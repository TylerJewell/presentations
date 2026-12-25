Please continue when the research is back.
---
Please continue.
---
Yes, create the models file from the plan's Model Plan.

On the decisions:

- D-11: the service gets its own login in the core banking system, separate from any person's and from the discovery session. Engineering is setting one up on the test environment that can create and approve loans, and nothing else. Plan for it; I'll confirm when it exists.
- D-12: the policy stands, so a weekly Emergency Loan of up to six months is eligible. Operations will raise the Emergency Loan's repayment limit in the core banking system before go-live. Record that as a follow-up for operations and as a go-live condition.
- D-10: staff sign in the way they do today. Use the bank's existing staff sign-in and take the engineering recommendation for the details.
- D-13: no. If the client's record cannot be read, the approval is not recorded; the approver sees that and tries again.
- D-14: one branch first. We will pilot with one branch for two weeks before the others.
- D-8, D-9 and D-15 to D-18: take your recommendations.

On the screens: add making and registering the three remaining mocks to the work before Phase 7, and bring them to me for review then.

Please commit the plan.
---
Engineering confirms the service's own login now exists on the test environment, with only the rights to read clients, products and loans, and to create and approve a loan. They also tell me the service must connect at http://127.0.0.1:8080/fineract-provider/api/v1 with that login; 8081 is only the discovery gateway and replaces any login with the discovery one. Please update the plan and the contract to use 8080 for the service, mark D-11 as done, and commit.
---
/exit
