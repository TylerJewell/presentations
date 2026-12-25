#!/bin/bash
# Read-only login for discovery probes. Fineract creates its tables later (Liquibase, as $FINERACT_DB_USER),
# so SELECT is granted through default privileges on that role. The tenants database is not readable:
# it holds the tenant connection passwords.
set -e
export PGPASSWORD=$POSTGRES_PASSWORD
psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname "$POSTGRES_DB" <<-EOSQL
  CREATE ROLE discovery LOGIN PASSWORD 'discovery';
  ALTER ROLE discovery SET default_transaction_read_only = on;
  REVOKE CONNECT ON DATABASE $FINERACT_TENANTS_DB_NAME FROM PUBLIC;
  GRANT CONNECT ON DATABASE $FINERACT_TENANT_DEFAULT_DB_NAME TO discovery;
  \c $FINERACT_TENANT_DEFAULT_DB_NAME
  GRANT USAGE ON SCHEMA public TO discovery;
  ALTER DEFAULT PRIVILEGES FOR ROLE $FINERACT_DB_USER IN SCHEMA public GRANT SELECT ON TABLES TO discovery;
EOSQL
