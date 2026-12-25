# The argument (Tyler's text)

Two versions, both written by Tyler on 2026-11-18. Use them as written; do not restructure them.

## General version

I was wondering why we have been able to show such amazing progress with Specify, and why others aren't making such
claims. I asked Claude to study vendors from a few different angles: what AWS is doing, what R&D measurement vendors
like DX, Jellyfish and LinearB are thinking, and what the low-code rapid development vendors like Replit, Lovable and
Vercel are doing.

There are a few interesting takeaways. Generally, almost all of the vendors stop at the PR itself, with some
exceptions. But where the exceptions take the system into production, the runtime guarantees around durability,
resilience and SLAs are not provided for the system the AI built. On AWS, they depend on whichever services the
generated infrastructure happens to pick. Replit states no SLA or recovery targets at all.

It makes me think about what the nature of Akka is.

Akka can turn any idea into a system that is ready for production, and keeps it trustworthy once it runs. Only Akka
combines three parts together:

- the path from an idea to a specification
- the pipeline that builds the system, and checks it against that specification
- the runtime the system is built for

Because the target runtime is known before any code is generated, AI writes less and reviewers need to review less.
Effectively, we produce far less slop where other systems end up slop-full. The properties that enterprise
architecture, risk, and security committees require are derived from our runtime once, and don't have to be
re-checked by the committee for every new system created.

When you own all three parts, delivery gets faster:

- The design space is fixed before code is generated. AI is only permitted to generate from Akka's components instead
  of choosing from many frameworks and databases. Less choice = less slop.
- The hardest requirements are satisfied by the runtime, not by AI-generated code, including identity, durability,
  replication, failover, scaling, sharding, circuit breakers, caching, and backpressure.
- A project's "done" is checked by a machine wherever it can be, and the human attestations are recorded alongside.
  When you describe an enterprise's requirements as a set of exit conditions, those exit conditions can be checked
  programmatically, tightened by the enterprise where needed, and you get a printed receipt that indicates a system is
  ready to ship.
- Production doesn't require a system to be re-architected. Akka's laptop runtime and the production runtime are the
  same.

It then stays trustworthy after the build:

- The security, identity, controls and interaction model that applied at build time also apply in production.
- Every change made to a specification is documented with a machine-generated receipt of what was verified, what
  remains open, and any waivers. There is an evidence trail that a requirement asked for by a user was implemented and
  verified.
- We capture production traces, evaluations and cost information about the execution of the system in our platform,
  and that can be used to feed the next specification improvement.
- Akka systems run wherever you need them to: in our cloud, in the customer's datacenter, or in a sovereign cloud.

So what defines an AI factory, at least from Akka's perspective?

- Every idea goes through the same stations: discovery, specify, plan, build, conform, ship.
- Every station passes versioned records to the next.
- Ambiguity and confusion are decisions that are resolved by humans, and documented alongside the versioned records of
  the stations.
- An organization can observe, visualize, and inspect the portfolio of ideas and where they are on their journey.
- Ideation governance exists: feedback loops to improve the delivery of the next idea, tokenomics (routing,
  optimization, spend measurement) used to prioritize and affect your priorities, and human judgement tied to deciding
  which ideas are beneficial vs. not.

And when you have all of these pieces in place, there are two ways to measure ROI for it:

- **Roadmap compression.** What was the acceleration and cost savings of scheduled, committed, and budgeted projects?
  In other words, how many projects in 2028 can you pull forward into 2027?
- **Legacy liability reduction.** What savings came from the elimination of legacy liabilities? This spans technical
  debt (replatforming to a microservices architecture), unsupported software modernization, replatforming off a
  mainframe, and unwanted support and license elimination.

So, yes, we are selling an AI platform, but we are selling the promise that any and every idea can become a reality in
the shortest, cheapest way.

## Manulife version (customer-facing, never tracked)

I was wondering why we have been able to show such amazing progress with Specify on Manulife's platform, and why our
rivals aren't making such claims. I studied a wide range of competitors, including SDLC-related tools, hyperscalers,
low-code platforms, and governance tooling.

This made me consider the nature of Akka, and what defines an AI platform like the one Manulife has built.

Akka can turn any idea into a system that is ready for production, and keeps it trustworthy once it runs.

We combine three parts:

- The path from an idea to a specification
- The pipeline that builds the system, and checks it against that specification
- The runtime the system is built for

Because the target runtime is known before any code is generated, the AI writes less and reviewers need to review
less. Effectively, we produce far less slop where other systems end up slop-full. The properties that enterprise
architecture, risk, and security committees require are derived from our runtime once, and don't have to be re-checked
by the committee for every new system created.

When you own all three parts, delivery gets faster:

- The design space is fixed before code generation. AI is only permitted to generate from Akka's components instead of
  choosing from many frameworks and databases. Less choice = less slop.
- The hardest requirements are satisfied by the runtime, not by AI-generated code, including identity, durability,
  replication, failover, scaling, sharding, circuit breakers, caching, and backpressure.
- A project's "done" is checked by a machine wherever it can be, and the human attestations are recorded alongside.
  When you describe an enterprise's requirements as a set of exit conditions, those exit conditions can be checked
  programmatically, tightened by the enterprise where needed, and you get a printed receipt that indicates a system is
  ready to ship.
- Production doesn't require re-architecting the system. Akka's laptop runtime and the production runtime are the same.

It then stays trustworthy after the build:

- The security, identity, controls and interaction model that applied at build time also apply in production.
- Every change made to a specification is documented with a machine-generated receipt detailing what was verified,
  what remains open, and any waivers. There is an evidence trail that a requirement asked for by a user was implemented
  and verified.
- We capture production traces, evaluations, and cost information about the system's execution, which can feed the
  next specification improvement.
- Akka systems run wherever you need them to: your laptop, your datacenter, or in a sovereign cloud.

So what defines an AI factory for Manulife's platform, at least from Akka's perspective?

- Every idea goes through the same stations: discovery, specify, plan, build, conform, ship.
- Every station passes versioned records to the next.
- Ambiguity and confusion are decisions resolved by humans, and documented alongside the versioned records of the
  stations.
- An organization can observe, visualize, and inspect the portfolio of ideas and where they are on their journey.
- Ideation governance exists: feedback loops to improve the delivery of the next idea, tokenomics (routing,
  optimization, spend measurement) used to prioritize and affect your priorities, and human judgement tied to deciding
  which ideas are beneficial vs. not.

When you have all these pieces in place, there are two ways to measure ROI:

- Roadmap compression. What was the acceleration and cost savings for scheduled, committed, and budgeted projects? In
  other words, how many projects in 2028 can you pull forward into 2027?
- Legacy liability reduction. What savings came from the elimination of legacy liabilities? This spans technical debt
  (replatforming to a microservices architecture), unsupported software modernization, replatforming off a mainframe,
  and unwanted support and license elimination.

So, yes, we are building an AI platform for Manulife, but what we are really doing together is selling the promise that
any and every idea can become a reality in the shortest, cheapest way.

## Decisions Tyler made on the argument

- Pro-code against low-code needs no argument; the market already sees low-code's design limits. Akka constrains the
  parts, not the design.
- The runtime list (including circuit breakers and caching) stands as written.
- The breadth of systems built on Akka is stated without counts; the 68 open-source rebuilds under
  `C:\Users\tyler\specify` are the internal evidence.
