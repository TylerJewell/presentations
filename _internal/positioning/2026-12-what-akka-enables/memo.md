# What Akka enables: positioning for the executive meetings

Draft of 2026-12-05 for Tyler. Internal; this folder is gitignored. Candidate sentences are proposals for Tyler to
reword, and nothing here replaces approved wording until he does.

Files in this folder:

- `memo.md`: this synthesis.
- `strategist-take.md`: an independent recommendation written on the Fable model from the same sources without seeing
  this memo. It holds the full 11.5-minute talk track, the per-executive table, nine objections with answers, and 13
  evidence items.
- `research-market-positioning.md`: how 13 vendors position themselves and what executives say they buy.
- `research-vulnerabilities-and-rebuild-economics.md`: CVE growth, AI-found vulnerabilities, time to exploit,
  regulation, and what the evidence can and cannot carry.

The two recommendations agree on the main answer. Their differences are listed near the end.

## The recommendation

- Each executive meeting opens on what a company can do with Akka, followed by one measurement. "AI platform" stays as
  the category, and the canon sentence stays as the definition, said third.
- The word "transformation" is dropped. AWS Transform is a product name, and Accenture, Infosys and Kyndryl use the word
  for programs their people deliver. A buyer who hears it asks who delivers the program, and Akka Specify is tooling the
  customer runs.
- The opening sentence is Tyler's essay sentence with existing systems named: "Akka can turn any idea or any existing
  system into a system that is ready for production, and keeps it trustworthy once it runs."
- The second sentence is the measurement: a Fortune Global 500 insurer's mainframe system of 895 COBOL programs reached
  a working replacement in about 24 hours and its first pre-production system 96 hours after the work began, with about 200 hours of people's
  time.
- The third sentence is the canon: "We provide a platform for scaling AI, efficiently."

## The comparison each opening invites

| Opening | The buyer compares Akka with | Result for Akka |
|---|---|---|
| "AI platform" | Palantir AIP, ServiceNow, Agentforce, Databricks, Snowflake, Gemini Enterprise, Bedrock AgentCore, Azure AI Foundry | A feature grid where installed base and existing contracts decide |
| "Platform for AI-driven transformation" | Accenture, Infosys, Kyndryl, IBM, AWS Transform | A delivery comparison that a tooling vendor loses |
| "Modernization tool" | AWS Transform for mainframe, watsonx Code Assistant for Z, Mechanical Orchard | Akka leads on measured time and parity, and the purchase ends at cutover |
| What a company can do, with a measurement | The company's own alternatives: keep running and patching the system, fund a multi-year rewrite, or convert the code and run it on whatever infrastructure the tool picked | Akka has a measurement for each question, and no vendor page read claims to modernize, run and govern a system |

April Dunford's method starts from the alternatives the buyer would otherwise use. The fourth row is the only opening
that sets Akka against those alternatives.

## What Akka enables: four decisions change when a system is cheap to rebuild

The answer to "what do we enable" is a change in the cost of changing software. A rebuild now costs model usage plus a
few hundred hours of people's time. That changes four decisions every executive in the room already makes. Each
decision has a measure the executive can check.

| Decision | Before | With Akka | Measure | Evidence today |
|---|---|---|---|---|
| Patch or rebuild | An unsupported or outdated system is patched each year, because a rewrite is a multi-year program | A rebuild is priced against the system's yearly patch and support cost | Rebuild cost beside one year of patching and support | Rebuild side measured (insurer, 65 open-source ports, loan servicing); patch side has to come from each customer |
| Later or now | Projects wait for capacity in 2028 and 2029 | Projects scheduled for 2028 are delivered in 2027 | Roadmap compression, Tyler's first ROI measure | The insurer's two systems; Dojo's few weeks; Coupang |
| Keep or retire | Licences, leases, support contracts and unsupported software run on because nobody can replace them | Each retired system ends its obligations | Legacy liability reduction, Tyler's second ROI measure | Worked examples in the economics article; no customer's actual run cost yet |
| Fence off or connect | Agents cannot safely act on the legacy estate, and agent traffic raises the mainframe's peak licence charge | Each rebuilt capability is a service that applications and agents call as a governed tool | Reach: the share of the estate's capabilities callable through the platform | Endpoints on rebuilt capabilities are documented; no customer measure of reach yet |

The fourth row joins the two halves of Tyler's question. The modernization brings the legacy estate onto a runtime where
agents, governance, routing and cost control already apply.

## The platform's part in the initiative

Each part of the platform has its own place in the story, during the modernization and in the running estate
afterwards (Tyler, 2026-12-05: the runtime, Akka Verify and Akka Optimize are part of the initiative, not an
afterthought):

- **Akka Specify** rebuilds each system and checks it against the original, which ensures conformity and guarantees
  correctness.
- **The Akka runtime** gives every rebuilt system six nines of contractual availability, active-active regions,
  recovery in under a minute with no data lost, and scale by adding nodes. The AI writes none of that code, so the
  rebuild is smaller and the result keeps the reliability that made companies keep their mainframes.
- **Akka Verify** governs the AI that does the rebuilding and every AI system the estate runs afterwards: any control on
  any AI system, every interaction traced from the end user to the tools and models, a tamper-resistant record of every
  control execution, and new risks tested every week.
- **Akka Optimize** puts each request on the best model for the task, including smaller models trained on the
  company's data, and shows the spend of the rebuild runs and of every AI use case.

Read with AI as the builder, the canon sentence "We provide a platform for scaling AI, efficiently" already covers Akka
Specify on any system, AI-driven or not. `storyboard.md` gives each part its own section of the talk, with customer
results where they exist.

## The story, in seven beats

The full wording, timing and what is shown for each beat are in `strategist-take.md` section 4.

1. A company can now replace a system it depends on in days (the insurer's 24, 96 and 200 hours).
2. Legacy systems slow down every project that touches them, because few people can still change them safely. The
   new product, the regulatory change, the AI program and the security fix all wait for that change.
3. Akka builds for a runtime it already knows and checks the result against the original (2,000 of 2,000 cases; 15,282
   of 15,308 across ten rebuilt open-source systems; a conformance receipt).
4. A modernization fits inside the annual plan (worked example: about $44,000 to rebuild against about $975,000 a year
   to run; savings start at switch-off, 8 to 18 months after the start in vendor-reported cases).
5. The rebuilt system is ready for agents and governed from its first day (endpoints, interaction log, a Verify verdict,
   the Optimize spend view).
6. The company keeps the factory and measures the result as roadmap compression and legacy liability reduction.
7. One system and one week give the company its own numbers.

## The vulnerability argument: what it can and cannot claim

The evidence carries these statements:

- Vulnerability discovery is accelerating, and AI now drives much of it. FIRST's June 2026 forecast puts 2026 near
  66,000 CVEs. Anthropic alone had disclosed 5,087 vulnerabilities across 680 open-source projects by 2026-11-02, and
  629 had been patched.
- Exploitation now often comes before the patch. Mandiant's M-Trends 2026 estimates the mean time to exploit at minus
  7 days, and exploits were the most common way into an organization for the sixth year, at 32% of intrusions.
- Outdated components are the norm. Black Duck's 2026 audit found components four or more years out of date in 92% of
  the codebases it audited.
- The EU Cyber Resilience Act requires manufacturers to handle vulnerabilities for a product's lifecycle, with reporting
  from 2026-09-11 and the main obligations from 2027-12-11.

The evidence does not carry "it is cheaper to rebuild than to patch" as a general fact. No public source compares the
two costs, and FIRST reports that the share of CVEs needing fast action is small and steady. The claim holds for a
named system once the company's yearly patch cost sits beside a measured rebuild cost. For a CISO, the strongest form
is the patch-or-rebuild row above, with the comparison run on one of the CISO's own systems. The meeting opens on
exploit timing and outdated components, never on CVE volume.

## Where this memo and the strategist's take differ

- **The four decisions.** The strategist's take orders the story around the modernization result. This memo adds the
  four decisions as the answer to "what we enable", because they give the CEO and CFO a list of their own choices
  rather than a list of Akka's features. Both versions use the same beats.
- **Continuous modernization.** The strategist's take holds back "a company keeps each system current by rebuilding
  it from its specification" until a second rebuild of an Akka system is measured. The settled Specify positioning
  already states that Akka Specify keeps software free of technical and knowledge debt as it ages. The board meeting can
  close on that settled sentence, presented as how the factory works rather than as a measured result.
- **The one-week offer.** The article draft says "Akka will run a full modernization of one of your systems at no cost,
  in one week, on your premises." The strategist's take rewords it so the company's engineers run the factory and their
  hours are logged, which keeps Akka Specify as tooling. "At no cost" is a price statement, and the rule against prices
  in positioning applies to it. Tyler decides whether the offer is said in the meeting or left to the follow-up.
- **Starting segment.** The strategist's take names financial-services legacy estates as the first segment, because the
  measurements come from an insurer and DORA requires financial entities to keep ICT systems updated. That fits these
  meetings; the opening sentence still names any idea and any existing system, so Akka is never classed as a migration
  tool.

## Decisions for Tyler

1. The opening sentence, in Tyler's words. The candidate is his essay sentence with "or any existing system" added.
2. Settled 2026-12-05: Tyler keeps "AI-driven transformation" as part of the overarching message, which is the accelerated replatforming, modernization and AI-driven transformation of the company's whole ideation and brownfield roadmap. See `storyboard.md`.
3. Whether the four decisions become the story's frame.
4. How the one-week offer is worded, and whether "at no cost" is said.

## Facts to confirm before the first meeting

- The John Hancock system's cutover date, once it reaches production. The 96 hours runs from the start of the work to
  its first pre-production system (Tyler, 2026-12-05).
- Who worked the 200 hours, by role and employer. The answer decides the "isn't this a services pitch" objection.
- The customer facts settled on 2026-12-05 are in `storyboard.md`, "Facts settled".

The strategist's section 7 lists the 13 items of evidence to gather by 2027-03-31. The first four to gather are a
cutover and first-90-days record for the insurer, the 200 hours by employer, one patch-versus-rebuild comparison on a
customer system, and before-and-after component ages and known vulnerabilities for the 65 open-source ports, which are
public and need no customer permission.

## Corrections found on the way

- The economics article draft (`website/demo/economics-of-modernization/draft.md:782`) says Akka Specify "runs on the
  platform", which the canon bars.
- The research note's CVE growth figure was corrected to about 3.3x from 2020 to 2025 on Epoch's series.
