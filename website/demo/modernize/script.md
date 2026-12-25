# Modernizing with Akka Specify: narration script

Edit the narration under each scene. One paragraph per scene; each sentence becomes one voice clip.
Scene titles are for reference.

## 1.1 The question

AI can write code in minutes. But an enterprise needs a system it trusts before it can go into production. A production system is complete, tested, and adheres to its corporate privacy, security, architecture, and risk standards.

## 1.2 A software factory

Akka Specify creates and runs software factories for your IT initiatives. Each factory builds its system end to end: it writes the code, runs the system, and validates it against every corporate policy. You make decisions that only people with an understanding of your business should make: what the system is for, how to deal with ambiguity, and what must pass before a release can be made.

## 1.3 What makes it production-ready

Four things make systems created with Akka Specify production-ready. Every fact a factory uses to design a system is traced and recorded in a reusable specification. Every behaviour is checked against the original system, if one exists. Every review the enterprise requires is an exit condition, checked automatically by auditors. And it runs on Akka's platform, inside your own network, with Akka's guarantees for resilience and scalability.

## 1.4 Factories at work in regulated environments

Akka has delivered factories that work in multiple regulated environments. At a regulated payments provider, recent college graduates put an AI system into production in weeks. A global insurer rebuilt a twenty-year-old underwriting calculator in under a week, matching the original case for case. A Fortune 200 financial services firm moved its payments off a forty-year-old mainframe in a couple of months.

## 1.5 Two ways to start

A factory can start from an idea or from a system that already exists. From an idea, discovery turns user requirements, support history, and an analysis of peers and rivals into the specification of a new system, an AI system or any other. From an existing system, the factory ports or modernizes it, and the original becomes the framework for validating and proving that the new system is a behavioral match. Both paths end in the same place: a tested system ready for production.

## 1.6 What this film shows

Let's see how Akka Specify works by following the modernization of an existing system, from what it does today to a verified twin in pre-production. The factory has five stations: discover, decide, specify, build, and release.

## 2.1 Modernizing a freight-rating engine

The system is a freight-rating engine. It prices every shipment a logistics company carries, and it is twenty-two years old. It lives in a tariff book, in the code around it, and in a production service, and what it does is known only by running it. We'll do this within Claude Code or your favorite IDE or harness with Akka's AI plugins added.

## 3.1 Discover: what goes in

Discovery gathers everything that tells the factory what the system should do. It reads the user requirements, the support tickets of past years, and an analysis of peers and rivals, which suggests capabilities that make sense for this enterprise. When a system already exists, discovery reads it and runs it too.

## 3.2 Discover: what it does today

For the freight-rating engine, the sources are the tariff book, the code, production behaviour, and the people who run it. Each fact discovery finds is written down with the evidence behind it. A person confirms each fact before anything is built on it, so the rebuild rests only on what is known.

## 3.3 Probes: run the original and watch it

A probe is a check that runs the original system and records what it does. Akka Specify ships with numerous probes to identify routes and data, the services it calls, and how it behaves over a sequence of calls, over time, and across the range of an input. A fact a probe exercised is stronger than a fact read in the code, and the record says which kind each fact is.

## 3.4 Analysis: where the sources disagree

Analysis lines the sources up and lists every place where ambiguity or a conflict appears. Here, the tariff book and production apply two surcharges in a different order. Each conflict becomes a decision that an owner signs before any code is written, and every difference that remains is recorded.

## 4.1 Decide: the answer key

The original system becomes the answer key. Shipments are generated at every weight break, every zone edge, and every conflict, and the original prices each one. Parity means the rebuild gives the same price, to the cent, for every one of them. The rebuild's correctness is then measured, shipment by shipment.

## 5.1 Specify: what goes in

The specification holds what the system is for: its user stories, its requirements, its measurable success criteria, the owner's decisions, and the exit conditions it must pass. An exit condition is a rule a release must meet before it ships. Every requirement cites the finding it rests on, so every line of the specification rests on evidence.

## 5.2 Plan: who builds what, and in what order

The plan breaks the specification into tasks and works out which can run at the same time. Tasks that can run together do, across user stories. Each task is matched to a model by risk: the rating rules go to the most capable model, routine components to a faster one.

## 6.1 Build: designed from Akka's components

The factory designs this system from Akka's components, chosen and composed for what it must do: endpoints for its callers, a workflow, event-sourced entities that keep every change, and views for queries. The rating rules stay in plain code that can be read and tested on its own. Akka's other components are agents, key-value entities, consumers, and timed actions. A factory mixes and matches all of them to compose any kind of IT system imaginable.

## 6.2 The documentation it writes

The factory also writes this system's documentation: a component graph, a domain model, a state lifecycle, an interaction diagram, a flow sequence, and an API reference.

## 6.3 Integrated testing: every behaviour, every build

Tests are written before the code they test. Integration tests run the components on the real runtime, and the answer key runs on every build. If a price drifts from the original, the build fails at that moment, months before acceptance testing. On every build, the rebuild and the original agree.

## 7.1 Release: exit conditions and auditors

An organization sets its exit conditions once, and they apply to every project's factory. They say what privacy, security, architecture, and risk require of every system the organization releases. An auditor is the automatic check behind each condition. It runs a command, probes the running service, or reads the code. A system that passes them has passed the reviews the organization defined, before the reviewers meet.

## 7.2 The record

Every requirement is traced to a task and to a test. Every decision, every recorded difference, and every model call is kept with the change. The reviewers read one record, and it is complete.

## 8.1 Into the organization's own network

Akka's platform runs inside the organization's own network. A release that passes its exit conditions goes straight into pre-production for user acceptance, already active in two regions, with high availability and disaster recovery. The original keeps pricing shipments beside it until the parallel run shows they agree on live traffic.

## 8.2 Many factories, in a loop

Specify also runs factories at scale: each project runs as its own factory, and many run at once. Akka ported sixty-five open-source projects at once this way. Specify assesses each factory's performance, measures its cost, and improves the next iteration.

## 9.1 Beyond modernization

Enterprises come to Akka for an AI platform, and put an innovation engine to work. Modernization is one use of it. Each idea gets a factory of its own, whether it is an AI system or any other IT system.

## 9.2 The roadmap, collapsed

Every idea on an organization's roadmap can have its own factory: a new AI system, a new service, or a system that already exists. Specify runs as many factories as there are projects. The roadmap collapses, and the innovation planned for 2028 and 2029 can be delivered in 2027.

## 9.3 Who runs it

Running a project's factory takes a product owner's judgement: knowing what the system is for, deciding where the sources disagree, and approving what it must pass. What each system does is kept in its specification, where anyone who joins can read it.

## 9.4 Close

Bring one idea from your roadmap, or one system you would like to modernize. We will run it through its own factory with you and show you its specification, its plan, and its exit conditions.
