# What I know about today's system

I own lending operations. I am not an engineer, so this is how the system looks from the business side.

## Who uses it

- **Loan officers** in the branches enter applications for existing clients and attach the loan product the client chose.
- **Approvers** in the credit team work through the pending applications and approve or reject each one.
- **Operations** disburses approved loans. That part works and is out of scope.

## What it decides

- Whether an application fits the loan product: the amount, the length of the loan and the repayment frequency.
- Whether the client is allowed to borrow: an active client, and not already over the number of open loans we allow.
- Approve or reject, which is the approver's decision.

## Where the rules live

- Each loan product is set up in the core banking system with its own limits. Our products are Personal Loan, Small Business
  Loan and Emergency Loan.
- Our written lending policy (`lending-policy.md`) sets the bank's limits. I believe the product setup matches it, but it has
  been changed by different people over the years and I am not certain.
- Some practice is not written anywhere. Approvers know it.

## What we can look at

- The core banking system is Apache Fineract. Our test environment runs a copy of it with sample clients and applications.
- The engineering team can give read access to its source code and a read-only copy of its database.

## Questions I already have

- Do the product limits in the system still match the policy?
- Can an approver approve an application they entered themselves? Policy says no.
- How many applications are refused today, and for which reasons?
