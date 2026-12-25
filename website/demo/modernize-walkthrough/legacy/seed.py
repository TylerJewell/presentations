"""Seed the local Fineract with the loan products, staff, clients and applications the walkthrough discovers.

Everything goes through Fineract's REST API. Standard library only. Run on a fresh database:

    py -3 legacy/seed.py

On an already seeded database, `py -3 legacy/seed.py --discovery-user` adds only the probes' user and
`--service-user` only the loan-applications service's user. Both are idempotent.

The data is generated from a fixed random seed, with dates relative to today. The deliberate drifts from
owner/lending-policy.md are listed in legacy/README.md.
"""

import base64
import json
import random
import sys
import urllib.error
import urllib.request
from datetime import date, timedelta

BASE = "http://127.0.0.1:8080/fineract-provider/api/v1"
TENANT = "default"
ADMIN = ("mifos", "password")
OFFICER = ("msantos", "Maria.Santos#2026")
APPROVER = ("dchen", "David.Chen#2026")
# The user legacy/gateway.mjs sends for discovery probes: reads everything and may submit loan applications.
DISCOVERY = ("discovery", "Discovery.Probe#2026")
# The loan-applications service's own login (plan D-11): the calls in its contracts/core-banking.md and nothing else.
SERVICE = ("loan-service", "Loan.Service#2026")

TODAY = date.today()
FMT = {"locale": "en", "dateFormat": "yyyy-MM-dd"}
rng = random.Random(7)


def call(method, path, body=None, user=ADMIN):
    token = base64.b64encode(f"{user[0]}:{user[1]}".encode()).decode()
    req = urllib.request.Request(
        BASE + path,
        method=method,
        data=None if body is None else json.dumps(body).encode(),
        headers={
            "Authorization": "Basic " + token,
            "Fineract-Platform-TenantId": TENANT,
            "Content-Type": "application/json",
        },
    )
    try:
        with urllib.request.urlopen(req, timeout=60) as resp:
            return json.loads(resp.read() or b"{}")
    except urllib.error.HTTPError as e:
        sys.exit(f"{method} {path} failed: {e.code} {e.read().decode(errors='replace')[:2000]}")


def d(day):
    return day.isoformat()


# ---------------------------------------------------------------- products

# Policy table (lending-policy.md section 2). Fineract expresses a term as a number of repayments, so with
# monthly repayments the longest term in months is maxNumberOfRepayments.
PRODUCTS = {
    "Personal Loan": dict(short="PL01", min_p=1_000, max_p=25_000, default_p=10_000,
                          min_n=6, max_n=60, default_n=24, rate=12.0),       # drift: policy longest term is 48
    "Small Business Loan": dict(short="SB01", min_p=5_000, max_p=150_000, default_p=40_000,
                                min_n=12, max_n=60, default_n=36, rate=9.5),  # drift: policy largest amount is 100,000
    "Emergency Loan": dict(short="EM01", min_p=200, max_p=2_000, default_p=1_000,
                           min_n=1, max_n=6, default_n=3, rate=18.0),
}


def create_product(name, p):
    body = {
        "name": name, "shortName": p["short"], "description": f"{name} (retail and small business lending)",
        "currencyCode": "USD", "digitsAfterDecimal": 2, "inMultiplesOf": 0,
        "principal": p["default_p"], "minPrincipal": p["min_p"], "maxPrincipal": p["max_p"],
        "numberOfRepayments": p["default_n"], "minNumberOfRepayments": p["min_n"], "maxNumberOfRepayments": p["max_n"],
        "repaymentEvery": 1, "repaymentFrequencyType": 2,
        "interestRatePerPeriod": p["rate"], "interestRateFrequencyType": 3,
        "amortizationType": 1, "interestType": 0, "interestCalculationPeriodType": 1,
        "transactionProcessingStrategyCode": "mifos-standard-strategy",
        "daysInMonthType": 1, "daysInYearType": 1, "isInterestRecalculationEnabled": False,
        "accountingRule": 1, "loanScheduleType": "CUMULATIVE",
        "startDate": "2019-01-01", **FMT,
    }
    return call("POST", "/loanproducts", body)["resourceId"]


# ---------------------------------------------------------------- staff and users

def create_role(name, description, permissions):
    role_id = call("POST", "/roles", {"name": name, "description": description})["resourceId"]
    call("PUT", f"/roles/{role_id}/permissions", {"permissions": {p: True for p in permissions}})
    return role_id


def create_staff_user(first, last, login, role_id):
    staff_id = call("POST", "/staff", {
        "officeId": 1, "firstname": first, "lastname": last, "isLoanOfficer": True, "isActive": True,
        "joiningDate": "2018-03-01", **FMT,
    })["resourceId"]
    call("POST", "/users", {
        "username": login[0], "firstname": first, "lastname": last, "email": f"{login[0]}@example.test",
        "officeId": 1, "staffId": staff_id, "roles": [role_id], "sendPasswordToEmail": False,
        "password": login[1], "repeatPassword": login[1], "passwordNeverExpires": True,
    })
    return staff_id


# ---------------------------------------------------------------- clients

FIRST = ["Amara", "Ben", "Chloe", "Dmitri", "Elena", "Farid", "Grace", "Hiro", "Ines", "Jonas", "Kemi", "Liam",
         "Mei", "Nadia", "Omar", "Priya", "Quinn", "Rosa", "Samuel", "Tara", "Umar", "Vera", "Wen", "Ximena",
         "Yusuf", "Zoe", "Aled", "Bianca", "Carlos", "Dana", "Emeka", "Freya", "Gustavo", "Hana", "Ivan", "Julia",
         "Kofi", "Lena", "Mateo", "Noor", "Oskar", "Paula", "Rafael", "Sofia", "Tomas"]
LAST = ["Okafor", "Lindqvist", "Moreau", "Petrov", "Garcia", "Haddad", "Mensah", "Tanaka", "Ferreira", "Weber",
        "Adeyemi", "Byrne", "Lin", "Rahman", "Aziz", "Iyer", "Novak", "Silva", "Kowalski", "Patel", "Hussain",
        "Ivanova", "Zhang", "Ortega", "Demir", "Fischer", "Jones", "Rossi", "Mendes", "Cohen", "Eze", "Nilsen",
        "Costa", "Sato", "Popov", "Becker", "Owusu", "Berg", "Torres", "Ali", "Larsen", "Romero", "Duarte",
        "Marino", "Svoboda"]


def create_client(i, opened, active):
    body = {"officeId": 1, "legalFormId": 1, "firstname": FIRST[i], "lastname": LAST[i],
            "externalId": f"CUST-{1000 + i}", "submittedOnDate": d(opened), "active": active, **FMT}
    if active:
        body["activationDate"] = d(opened)
    return call("POST", "/clients", body)["clientId"]


# ---------------------------------------------------------------- applications

REJECT_REASONS = {
    "Personal Loan": ["Income does not support the repayments", "Existing arrears with the bank",
                      "Incomplete income documents", "Debt-to-income ratio above 45%"],
    "Small Business Loan": ["Business trading history under two years", "Cash flow does not support the repayments",
                            "Incomplete financial statements", "Client already holds two open loans"],
    "Emergency Loan": ["Client already holds two open loans", "Account held for under 90 days",
                       "Existing arrears with the bank"],
}

OUTCOMES = ["pending"] * 22 + ["approved"] * 18 + ["rejected"] * 30 + ["disbursed"] * 74 + ["withdrawn"] * 6


def submit(client, product_id, p, principal, months, submitted, submitter, officer_staff, weekly=False):
    freq = 1 if weekly else 2
    body = {
        "clientId": client, "productId": product_id, "loanType": "individual", "loanOfficerId": officer_staff,
        "principal": principal, "loanTermFrequency": months, "loanTermFrequencyType": freq,
        "numberOfRepayments": months, "repaymentEvery": 1, "repaymentFrequencyType": freq,
        "interestRatePerPeriod": p["rate"], "amortizationType": 1, "interestType": 0,
        "interestCalculationPeriodType": 1, "transactionProcessingStrategyCode": "mifos-standard-strategy",
        "expectedDisbursementDate": d(submitted + timedelta(days=7)), "submittedOnDate": d(submitted), **FMT,
    }
    return call("POST", "/loans", body, user=submitter)["loanId"]


def decide(loan, outcome, product, submitted, approver=APPROVER):
    decided = min(submitted + timedelta(days=rng.randint(1, 6)), TODAY)
    if outcome == "rejected":
        call("POST", f"/loans/{loan}?command=reject",
             {"rejectedOnDate": d(decided), "note": rng.choice(REJECT_REASONS[product]), **FMT}, user=approver)
        return
    if outcome == "withdrawn":
        call("POST", f"/loans/{loan}?command=withdrawnByApplicant",
             {"withdrawnOnDate": d(decided), "note": "Client withdrew the application", **FMT}, user=OFFICER)
        return
    call("POST", f"/loans/{loan}?command=approve",
         {"approvedOnDate": d(decided), "expectedDisbursementDate": d(decided), **FMT}, user=approver)
    if outcome == "disbursed":
        paid = min(decided + timedelta(days=rng.randint(0, 3)), TODAY)
        call("POST", f"/loans/{loan}?command=disburse", {"actualDisbursementDate": d(paid), **FMT})


def create_api_user(login, first, last, role_name, role_description, permissions):
    if any(u["username"] == login[0] for u in call("GET", "/users")):
        print(f"{login[0]} user: already present")
        return
    role_id = create_role(role_name, role_description, permissions)
    call("POST", "/users", {
        "username": login[0], "firstname": first, "lastname": last,
        "email": f"{login[0]}@example.test", "officeId": 1, "roles": [role_id], "sendPasswordToEmail": False,
        "password": login[1], "repeatPassword": login[1], "passwordNeverExpires": True,
    })
    print(f"{login[0]} user: created")


def create_discovery_user():
    create_api_user(DISCOVERY, "Discovery", "Probe", "Discovery Probe",
                    "Reads everything and submits loan applications, for discovery probes",
                    ["ALL_FUNCTIONS_READ", "CREATE_LOAN"])


def create_service_user():
    # Reads a client and its loan accounts, the loan products and a loan by external id; creates and approves a loan.
    create_api_user(SERVICE, "Loan Applications", "Service", "Loan Applications Service",
                    "The loan-applications service: reads clients, loan products and loans; creates and approves loans",
                    ["READ_CLIENT", "READ_LOANPRODUCT", "READ_LOAN", "CREATE_LOAN", "APPROVE_LOAN"])


def main():
    if "--discovery-user" in sys.argv[1:] or "--service-user" in sys.argv[1:]:
        if "--discovery-user" in sys.argv[1:]:
            create_discovery_user()
        if "--service-user" in sys.argv[1:]:
            create_service_user()
        return
    existing = call("GET", "/loanproducts")
    if any(p["name"] == "Personal Loan" for p in existing):
        sys.exit("Already seeded. Reset with: docker compose -f legacy/compose.yaml down -v, then up -d, then rerun.")

    product_ids = {name: create_product(name, p) for name, p in PRODUCTS.items()}
    print("products:", product_ids)

    officer_role = create_role("Loan Officer", "Enters clients and loan applications",
                               ["ALL_FUNCTIONS_READ", "CREATE_CLIENT", "ACTIVATE_CLIENT", "CREATE_LOAN",
                                "UPDATE_LOAN", "WITHDRAW_LOAN"])
    approver_role = create_role("Credit Approver", "Approves or rejects pending loan applications",
                                ["ALL_FUNCTIONS_READ", "APPROVE_LOAN", "REJECT_LOAN", "CREATE_LOAN"])
    officer_staff = create_staff_user("Maria", "Santos", OFFICER, officer_role)
    approver_staff = create_staff_user("David", "Chen", APPROVER, approver_role)
    print("staff:", {"officer": officer_staff, "approver": approver_staff})

    # 45 clients: 40 active (8 opened in the last 90 days) and 5 never activated.
    clients = []  # (client id, opened, active)
    for i in range(45):
        active = i < 40
        if active and i >= 32:
            opened = TODAY - timedelta(days=rng.randint(20, 85))
        else:
            opened = TODAY - timedelta(days=rng.randint(200, 2500))
        clients.append((create_client(i, opened, active), opened, active))
    active_clients = [c for c in clients if c[2]]
    recent_clients = [c for c in active_clients if (TODAY - c[1]).days < 90]
    established = [c for c in active_clients if (TODAY - c[1]).days >= 200]
    print(f"clients: {len(clients)} ({len(active_clients)} active, {len(recent_clients)} opened under 90 days ago)")

    counts = {}
    edges = []

    def apply(client, product, principal, months, outcome, submitter=OFFICER, approver=APPROVER, weekly=False,
              submitted=None, label=None):
        cid, opened, _ = client
        if submitted is None:
            earliest = max(opened, TODAY - timedelta(days=180))
            latest = TODAY - timedelta(days=1 if outcome == "pending" else 8)
            if outcome == "pending":
                earliest = max(earliest, TODAY - timedelta(days=21))
            submitted = earliest + timedelta(days=rng.randint(0, max(0, (latest - earliest).days)))
        p = PRODUCTS[product]
        loan = submit(cid, product_ids[product], p, principal, months, submitted, submitter,
                      officer_staff if submitter == OFFICER else approver_staff, weekly)
        if outcome != "pending":
            decide(loan, outcome, product, submitted, approver)
        counts[(product, outcome)] = counts.get((product, outcome), 0) + 1
        if label:
            edges.append((loan, label))
        return loan

    # Edge cases discovery should find.
    for months in (50, 54, 57, 60):
        apply(rng.choice(established), "Personal Loan", rng.choice([8_000, 12_000, 18_000, 25_000]), months,
              "disbursed", label=f"Personal Loan of {months} months, approved (policy longest term 48)")
    apply(rng.choice(established), "Small Business Loan", 120_000, 48, "disbursed",
          label="Small Business Loan of 120,000, approved (policy largest amount 100,000)")
    apply(rng.choice(established), "Small Business Loan", 150_000, 60, "approved",
          label="Small Business Loan of 150,000, approved (policy largest amount 100,000)")
    for product, amount, months in (("Personal Loan", 9_000, 24), ("Small Business Loan", 30_000, 36),
                                    ("Emergency Loan", 1_500, 3)):
        apply(rng.choice(established), product, amount, months, "disbursed", submitter=APPROVER,
              label=f"{product} submitted and approved by the same user, dchen (policy 3.2)")
    for client in recent_clients[:2]:
        apply(client, "Emergency Loan", 1_200, 4, "disbursed",
              label=f"Emergency Loan to a client of {(TODAY - client[1]).days} days, approved (policy 2.2: 90 days)")
    # One client with three open loans (policy 1.2 allows two).
    triple = established[0]
    for product, amount, months in (("Personal Loan", 6_000, 24), ("Emergency Loan", 800, 3),
                                    ("Small Business Loan", 20_000, 24)):
        apply(triple, product, amount, months, "disbursed",
              label=f"Client {triple[0]} holds three open loans (policy 1.2 allows two)")

    # The rest: ordinary applications inside the policy.
    remaining = 150 - sum(counts.values())
    outcomes = OUTCOMES[:]
    rng.shuffle(outcomes)
    for outcome in outcomes[:remaining]:
        product = rng.choices(list(PRODUCTS), weights=[55, 25, 20])[0]
        pool = active_clients if product != "Emergency Loan" else established
        if product == "Personal Loan":
            principal, months = rng.randrange(1_000, 25_001, 500), rng.choice([6, 12, 18, 24, 36, 48])
        elif product == "Small Business Loan":
            principal, months = rng.randrange(5_000, 100_001, 2_500), rng.choice([12, 24, 36, 48, 60])
        else:
            principal, months = rng.randrange(200, 2_001, 100), rng.randint(1, 6)
        weekly = product == "Emergency Loan" and rng.random() < 0.3
        apply(rng.choice(pool), product, principal, months, outcome, weekly=weekly)

    print("applications by product and outcome:")
    for (product, outcome), n in sorted(counts.items()):
        print(f"  {product:20} {outcome:10} {n}")
    print("total:", sum(counts.values()))
    print("edge cases:")
    for loan, label in edges:
        print(f"  loan {loan}: {label}")
    create_discovery_user()
    create_service_user()


if __name__ == "__main__":
    main()
