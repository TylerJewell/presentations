# The legacy system: Apache Fineract, running and seeded

Internal to the walkthrough's production. The film does not show this file, and the project's Claude Code settings deny
reading it and `seed.py`, so discovery finds the drifts on its own.

## What is here

| Path | What it is |
|---|---|
| `fineract/` | Shallow clone of apache/fineract at commit `15c65a8959bc67e2871da9cac259598b2186cc2c` (develop, 2026-11-16). Treated as data: none of its build scripts are run. |
| `compose.yaml` | Fineract from the published image `apache/fineract:15c65a8959bc67e2871da9cac259598b2186cc2c` (the same commit) and PostgreSQL 18.3, using the repo's own env files and database init script. |
| `db-init/02-readonly.sh` | Creates the read-only `discovery` login on first start of the database. |
| `seed.py` | Seeds products, staff, clients and applications through Fineract's REST API, then the Fineract users `discovery` and `loan-service`. Standard library only; fixed random seed; dates relative to the day it runs. `--discovery-user` and `--service-user` add only that user (idempotent). |
| `gateway.mjs` | Reverse proxy on `127.0.0.1:8081` for discovery probes: forwards to Fineract with the tenant header and the `discovery` user's Basic auth. Node, standard library only. |

The published images are built per develop commit; release 1.16.1 has no image, so the clone is pinned to the commit of
a published image instead.

## Start, stop, reseed

From `website/demo/modernize-walkthrough/`:

```bash
docker compose -f legacy/compose.yaml up -d      # start; Fineract answers after about 90 seconds
docker compose -f legacy/compose.yaml stop       # stop, keeping the data
docker compose -f legacy/compose.yaml down -v    # stop and delete the data
```

Reseed (the script refuses to run on a database that already has the products):

```bash
docker compose -f legacy/compose.yaml down -v
docker compose -f legacy/compose.yaml up -d
# wait until this returns 200:
curl -s -o /dev/null -w '%{http_code}\n' -u mifos:password -H 'Fineract-Platform-TenantId: default' http://127.0.0.1:8080/fineract-provider/api/v1/offices
PYTHONIOENCODING=utf-8 py -3 -I legacy/seed.py   # about one minute
```

Use `127.0.0.1`, not `localhost`: the ports are bound to IPv4 only, and clients that try IPv6 first wait on every call.

## The gateway for probes

Probes send no credentials, so they reach Fineract through `gateway.mjs`. It replaces any credentials a caller sends
with the `discovery` user's, adds `Fineract-Platform-TenantId: default`, logs one line per request and writes its process
id to `legacy/gateway.pid`. `capture/record.ps1` starts it when nothing answers on port 8081.

Start and stop it by hand (PowerShell, from `website/demo/modernize-walkthrough/`):

```powershell
Start-Process node -ArgumentList "legacy\gateway.mjs" -WindowStyle Hidden -RedirectStandardOutput legacy\gateway.log -RedirectStandardError legacy\gateway.err.log
Stop-Process -Id (Get-Content legacy\gateway.pid)
```

## URLs, users and passwords (local test only)

| What | Where | User | Password |
|---|---|---|---|
| Fineract API | `http://127.0.0.1:8080/fineract-provider/api/v1`, header `Fineract-Platform-TenantId: default` | `mifos` (super user) | `password` |
| Loan officer (role Loan Officer) | same | `msantos` (Maria Santos) | `Maria.Santos#2026` |
| Approver (role Credit Approver) | same | `dchen` (David Chen) | `David.Chen#2026` |
| Probes (role Discovery Probe: `ALL_FUNCTIONS_READ`, `CREATE_LOAN`) | same, or through the gateway at `http://127.0.0.1:8081/fineract-provider/api/v1` with no credentials | `discovery` | `Discovery.Probe#2026` |
| Database, read-only | `postgresql://127.0.0.1:5433/fineract_default` | `discovery` | `discovery` |
| Database, superuser | same host and port | `root` | from `fineract/config/docker/env/postgresql.env` |

The `discovery` login can connect only to `fineract_default`, sees every table Fineract creates there, and runs every
transaction read-only. `capture/record.ps1` sets `FINERACT_DB_URL` to its address for recorded sessions.

From a shell without psql: `docker exec -e PGPASSWORD=discovery fineract-legacy-db-1 psql -h localhost -U discovery -d fineract_default`.

## The loan-applications service's login

The rebuild's plan (`project/specs/001-loan-applications/plan.md`, decision D-11, and `contracts/core-banking.md`) gives
the service its own Fineract login, holding the permissions for the calls in that contract and nothing else.
`py -3 -I legacy/seed.py --service-user` creates it on an already seeded database and is safe to run twice; a fresh
seed creates it too.

| User | Password | Role | Permissions | Contract calls they cover |
|---|---|---|---|---|
| `loan-service` | `Loan.Service#2026` | Loan Applications Service | `READ_CLIENT` | `GET /clients/{id}`, `GET /clients/{id}/accounts?fields=loanAccounts` |
| | | | `READ_LOANPRODUCT` | `GET /loanproducts`, `GET /loanproducts/{id}` |
| | | | `READ_LOAN` | `GET /loans/external-id/{applicationId}` |
| | | | `CREATE_LOAN` | `POST /loans` |
| | | | `APPROVE_LOAN` | `POST /loans/external-id/{applicationId}?command=approve` |

Checked on 8080 as `loan-service`: every call above answers 200, including a create with an external id and its
approval by external id. Creating a product or a role, changing a staff member, a role's permissions or a client,
disbursing a loan and listing users each answer 403. The loan that check created was then undone and deleted.

The service reads its settings from the environment, with the names in the plan's `quickstart.md`:

| Variable | Test environment value |
|---|---|
| `CORE_BANKING_URL` | `http://127.0.0.1:8080/fineract-provider/api/v1` |
| `CORE_BANKING_TENANT` | `default` |
| `CORE_BANKING_USERNAME` | `loan-service` |
| `CORE_BANKING_PASSWORD` | `Loan.Service#2026`, set in the shell or the run configuration, never written into `project/` |

The service goes to Fineract directly on 8080, not through the gateway on 8081. The gateway replaces every caller's
credentials with the `discovery` user's, so through 8081 the service would act as the probe user, not as `loan-service`.
`contracts/core-banking.md` names 8081 as the test environment; that address is right for probes and wrong for the
service.

## The seeded data

- Loan products Personal Loan, Small Business Loan and Emergency Loan, all USD, monthly repayments, interest 12%, 9.5% and
  18% a year. Fineract expresses a term as a number of repayments, so the longest term in months is the product's
  maximum number of repayments.
- One office (Head Office). Staff Maria Santos (loan officer) and David Chen (approver), both Fineract loan officers.
  The Loan Officer role can create clients and loans; the Credit Approver role can approve, reject and create loans.
  Disbursement is done by `mifos`, standing in for operations.
- 45 clients: 40 active, of which 8 opened 20 to 85 days ago and the rest 200 days to about 7 years ago; 5 submitted and
  never activated.
- 150 loan applications submitted over the last six months, mostly by `msantos`, decided by `dchen`:

| Product | Pending | Approved | Disbursed | Rejected | Withdrawn | Total |
|---|---|---|---|---|---|---|
| Personal Loan | 12 | 11 | 42 | 19 | 3 | 87 |
| Small Business Loan | 3 | 5 | 21 | 4 | 3 | 36 |
| Emergency Loan | 5 | 1 | 17 | 4 | 0 | 27 |
| **Total** | 20 | 17 | 80 | 27 | 6 | 150 |

Every rejection carries its reason as a note on the loan (for example "Income does not support the repayments",
"Business trading history under two years", "Client already holds two open loans"). About a third of the Emergency
Loans repay weekly.

## The deliberate drifts discovery should find

| Policy (owner/lending-policy.md) | Fineract today | Evidence in the data |
|---|---|---|
| 2. Personal Loan longest term 48 months | Product allows up to 60 repayments (60 months) | Loans 1 to 4: Personal Loans of 50, 54, 57 and 60 months, approved and disbursed |
| 2. Small Business Loan largest amount 100,000 | Product allows up to 150,000 | Loan 5: 120,000, disbursed; loan 6: 150,000, approved |
| 3.2 The person who entered an application may not approve it | Maker-checker is disabled (global configuration `maker-checker` off), and nothing stops a user approving their own application | Loans 7, 8 and 9: submitted and approved by `dchen` (`m_loan.created_by` = `approvedon_userid` = 5) |
| 2.2 Emergency Loan only to a client of at least 90 days | No such rule in Fineract | Loans 10 and 11: Emergency Loans to clients of 38 and 35 days, approved and disbursed |
| 1.2 At most two open loans per client | No such rule configured | Loans 12 to 14 give client 1 three active loans on purpose; across the seed, 12 clients hold three or more active loans, and 21 hold three or more counting pending and approved applications |

Rules that match the policy: Emergency Loan amounts and terms, the smallest amounts and shortest terms of all three
products, Personal Loan largest amount, Small Business Loan longest term, monthly repayments. Every application in the
seed is for an active client (policy 1.1), and every rejection has a reason (policy 3.3); whether Fineract enforces
either is for discovery to establish. Decisions are recorded with user and date (policy 4.1).

Loan and client ids are those of a fresh seed; they change if the seed changes.
