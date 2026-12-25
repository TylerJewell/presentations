# What the platform can become

Drafted 2026-11-17 in ai-console and carried here. Tyler's own framing is in `the-argument.md`; this file holds the
longer-range vision and the conditions for it.

## The vision

An enterprise's capacity to build is limited only by its capacity to decide.

Today the limit is engineering capacity and the process that decides whether a system may run. AI made code cheap and
left the review queue as it was, so delivery stayed flat.

When the vision is true:

- A business owner states an intent and makes the decisions it needs. A factory for that idea exists the same day.
- Risk officers write policy once, and every system inherits it. Systems meet architecture, security and compliance
  requirements by construction and produce the evidence themselves.
- Each system watches its own behaviour, cost and controls, proposes its next change as a specification, and waits for
  its owner's decision.
- An enterprise runs thousands of small, governed systems that it changes freely. Modernization becomes continuous.
- Systems run in any country, any cloud or the customer's own data centre, with the same guarantees everywhere.

Business owners make decisions. Risk officers write policy and read evidence. Engineers design factories and the
components they compose. Akka provides the factory and the ground it runs on.

## What has to be true

- Every change leaves one complete record: intent, decisions, plan, run records, verdict, receipt, and how it behaved
  in production.
- One policy artifact is enforced by both the build pipeline and the runtime.
- Running systems feed their own next specification, with the owner deciding.
- A regulator or auditor reads a system's evidence directly.
- The runtime's guarantees hold in every deployment model, including sovereign and disconnected ones.

## Measures past the merge

The measurement vendors cannot see these:

- time from an approved specification to a READY_TO_SHIP verdict;
- first-pass conformance: the share of changes that pass every exit condition on the first run;
- waivers granted, and by whom;
- change failure and recovery in production, per system;
- verdict changes on the running system, and the time to restore them;
- tokens and cost per delivered change.

## ROI (Tyler's two measures)

- Roadmap compression: projects scheduled for 2028 delivered in 2027, and the cost saved.
- Legacy liability reduction: technical debt, unsupported software, mainframe exit, and support and licence costs
  eliminated.
