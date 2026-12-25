# Governance Positioning Audit

Audit of slides 00–16 (excluding 10-governance, just rebuilt) for opportunities to elevate governance as a foundational Akka pillar — not a single section, but an undercurrent. Reference frame:

- **Classify / Approve / Enforce / Prove** — the runtime control loop
- **174-framework regulatory corpus** — pre-mapped controls
- **Uniform control plane** — ends per-team unevenness
- **Built-in audit/evidence pipeline** — proof, not promises

---

## Executive summary — highest-leverage shifts

- **Slides 01 (hero) and 04 (the answer) carry the most weight per word.** The hero today proves reliability with deployment/people/bank stats. Swap one stat (e.g. "19+ InfoSec certifications" → "174 regulatory frameworks pre-mapped" or "1 governance control plane"). On slide 04, the four SLA props (Infra/Tokens, Availability, Velocity, Accuracy) miss the most strategic axis. Replace "Accuracy" with **Governance** (Classify/Approve/Enforce/Prove) or add a fifth.
- **Slide 03 (complexity) already names "Govern — Policy" and "Oversee — Human Oversight" as two of the eight loop stages.** This is the single best place to declare the thesis: "Of these eight, governance is the one most teams handle unevenly — and the bottleneck to production." Reframe the eyebrow/headline to surface this.
- **Slide 06 (hyperscalers) is missing the strongest differentiator.** Hyperscalers ship metered parts; governance is wired by each team individually. Add a fourth row: **"Uniform Governance"** — Akka delivers one control plane, 174 frameworks; hyperscalers leave each team to assemble policy, audit, evals separately.
- **Slide 12 (packages) treats "19 certifications" as a footnote on the Ship It / Demo tabs.** The 174-framework regulatory corpus belongs on the packages slide as a structural property of every tier — it's what changes the buyer's procurement conversation.
- **Slides 11 (customers) and 09 (resilience) are story moments.** Add one governance proof point per customer slide (Manulife: 100 projects under a single control plane; Dojo: shipped under EU regulatory regime in weeks). On 09, "never goes down" should pair with "and always provable" — resilience without evidence isn't enterprise-grade.

---

## 00-title

1. **Summary** — Akka logo, headline "Reliable AI for every industry," subtitle "AGENTIC SYSTEMS PLATFORM," presenter card, scroll hint.
2. **Current governance framing** — None. "Reliable" carries weight but doesn't imply governance.
3. **Opportunity** — Modest. The title slide should stay clean, but the subtitle "AGENTIC SYSTEMS PLATFORM" could be extended with a single governance-loaded modifier. Alternatively, leave alone and let downstream slides do the work.
4. **Suggested edit** — Optional: subtitle → `GOVERNED AGENTIC SYSTEMS PLATFORM` or keep as-is. The accent word "Reliable" already implies provability; don't over-engineer the cover.

---

## 01-hero

1. **Summary** — "Est. 2007 — 18 years of production reliability. The runtime making the world's most complex systems reliable." Four stats: 100K+ deployments, 2B+ people, 52 banks, 19+ InfoSec certifications.
2. **Current governance framing** — One stat: "19+ InfoSec certifications." Buried as the last stat, framed as security not governance.
3. **Opportunity** — High leverage. The hero stats are how the audience anchors what Akka is. Replace or augment the 19+ stat with a governance frame. The "banks" stat already implies regulatory rigor — pair it with a governance stat to amplify.
4. **Suggested edit** — Reframe stat 4:
   - **From:** `19+ — InfoSec certifications`
   - **To:** `174 — Regulatory frameworks pre-mapped`
   - Or add a 5th stat: `1 — Control plane for Classify, Approve, Enforce, Prove`
   - Consider an eyebrow tweak: `Est. 2007 — 18 years of governed production` (subtle but lands).

---

## 02-types (The proof)

1. **Summary** — "The proof — The world's systems have relied on Akka for 18 years." Scrolling grid of customer/system types (rendered from data, not visible in HTML).
2. **Current governance framing** — None visible in the shell. The grid items likely lean on use-case + scale stats.
3. **Opportunity** — Low to medium. If the grid items include verticals (banks, healthcare, telco, public sector), each one carries an implicit governance regime. Consider tagging items with the framework they operate under (e.g., "52 banks — PCI/Basel/SOX," "healthcare networks — HIPAA/HITRUST").
4. **Suggested edit** — In the grid data (not the HTML shell), add a one-line regulatory tag per system type. Headline could read: `The world's most regulated systems have relied on Akka for 18 years.`

---

## 03-complexity

1. **Summary** — "The challenge — Agentic AI amplifies production complexity. Enterprise AI breaks in retrieval, evals, state, guardrails and observability." Four pillars (Intent/Autonomy/Boundaries/Posture) converge into an 8-stage loop: Data → Retrieval → Evals → Orchestration → Tracing → **Policy** → **Human Oversight** → Monitoring → loop.
2. **Current governance framing** — Strong-ish but understated. Two of the eight stages (Govern: Policy, Oversee: Human Oversight) are governance. The four pillars (Intent, Autonomy, Boundaries, Posture) are literally a governance taxonomy — Posture even names "evidence" and "risk tier."
3. **Opportunity** — Highest leverage in the deck. This slide already says it; it just doesn't *claim* it. The four pillars ARE the governance frame. Add a single subhead or callout that names this. Also: of the 8 loop stages, governance is the one teams handle most unevenly — that's the new problem card on slide 10, and it deserves a forward reference here.
4. **Suggested edit** —
   - Eyebrow stays "The challenge."
   - Subheadline reframe: **`Enterprise AI breaks where governance breaks — in policy, oversight, evals, and evidence.`**
   - Add a one-line bridge below the converge diagram: `Of these eight, governance is the one most teams do unevenly. That unevenness is the bottleneck to AI in production.`
   - Pillars are already a governance taxonomy — consider an eyebrow on the grid: `The four governance questions every agent must answer.`

---

## 04-platform (The answer)

1. **Summary** — "Akka is an Agentic AI Platform that optimizes your AI SLA." Four props: LOWER Infra & Tokens, 99.9999% Availability, MAX Velocity, HIGHER Accuracy.
2. **Current governance framing** — None of the four SLA props mention governance. Accuracy is the closest adjacent.
3. **Opportunity** — Very high. This is the "what Akka is" slide. The SLA frame currently is cost + uptime + speed + quality — pure engineering. Add governance as a first-class SLA dimension. The runtime control loop (Classify/Approve/Enforce/Prove) is uniquely Akka and belongs here.
4. **Suggested edit** —
   - Replace `HIGHER — Accuracy` with `PROVEN — Governance` (Classify, Approve, Enforce, Prove — one runtime, one audit trail).
   - Or add a 5th prop. Or: keep 4 but rename "Accuracy" → "Evidence" with desc covering both eval quality and audit evidence.
   - Headline tweak option: `Akka is an Agentic AI Platform that optimizes your AI SLA — and proves it.`

---

## 05-platform-use-cases

1. **Summary** — "One platform. Every AI use case." Three customer rows: Dojo (12 weeks, AI apps), Fox/Tubi (5B tokens/sec, dynamic automation), Manulife (2,000 devs across 100 projects).
2. **Current governance framing** — Implicit only. Manulife's "100 projects on a single platform" is a governance story (one control plane), but it's framed as scale.
3. **Opportunity** — Medium. The Manulife row is a hidden governance proof. Reframe it from "scale" to "uniform governance at scale." Dojo (payments, EU) is also a regulatory story.
4. **Suggested edit** —
   - Manulife row story: **`2,000 developers across 100 projects — one control plane, one governance posture, zero per-team drift.`**
   - Dojo row story: add `under EU payment regulations` after `production AI system`.
   - Subhead option: `AI apps, dynamic automation, multi-project AI — same operating model, same governance, same playbook.`

---

## 06-hyperscalers

1. **Summary** — "Akka vs. Hyperscaler — Akka delivers the system. Hyperscalers sell you metered parts." Three rows: Cloud Freedom, Predictable Fees, Integrated AI.
2. **Current governance framing** — None explicit. "Integrated AI" mentions guardrails in the hyperscaler-side rebuttal but doesn't claim governance for Akka.
3. **Opportunity** — Very high. This is the head-to-head — the place where Akka's differentiators must be uncompromising. Governance is the cleanest hyperscaler gap: AWS/Azure/Gemini ship eval services, policy services, audit services as separate metered parts that each team wires themselves. Akka ships one control loop.
4. **Suggested edit** — Add a 4th row:
   ```
   Uniform Governance
   ─────────────────
   Akka: One runtime control loop — Classify, Approve, Enforce, Prove.
   174 regulatory frameworks pre-mapped. One control plane across every
   team, every project, every region.

   Hyperscalers: Per-team assembly — your engineers wire policy, evals,
   audit, evidence from separate metered services. Governance drifts by team.
   ```

---

## 07-innovations

1. **Summary** — "Three core innovations — structural within the Akka runtime." 01 actor concurrency/clustering. 02 stateful durable sharded data. 03 event-driven streaming with backpressure.
2. **Current governance framing** — None. Pure architecture.
3. **Opportunity** — Low to medium. These are technical primitives — but each enables a governance capability that's worth one-line tagging. Durable state = audit trail by construction. Event streams = enforceable evidence pipeline. Actor isolation = per-tenant policy boundaries.
4. **Suggested edit** —
   - Innovation 02 caps already include "Durable execution workflows." Add a cap: **`Tamper-evident audit log`** or **`Built-in evidence pipeline`**.
   - Innovation 03 caps already include HA/DR. Add a cap: **`Streaming evidence to audit`**.
   - Subhead option: `Three innovations — and the governance properties no add-on can retrofit.`
   - Don't overdo it. The slide's job is technical depth; one cap per column is enough.

---

## 08-devzero (Spec-driven)

1. **Summary** — "Describe what you want. Ship it in hours." Spec → architecture → deployed service. Three props: No code required, Hours not weeks, No lost knowledge.
2. **Current governance framing** — One mention: prop 2 desc reads `Spec to deployed service with HA and governance.` Buried.
3. **Opportunity** — High. Spec-driven development is the lever for fixing per-team governance unevenness — if the spec includes the governance contract, every team ships with the same posture. This is currently a throwaway phrase.
4. **Suggested edit** —
   - Prop 2 desc: **`Spec to deployed service with HA, governance, and audit evidence built in.`**
   - Add a 4th prop or reframe prop 3:
     - `Governance by default — Spec carries policy, autonomy thresholds, and evidence requirements. Every service ships with the same posture.`
   - Eyebrow option for the slide: `Dev cost → zero. Governance drift → zero.`

---

## 09-resilience

1. **Summary** — "Resilience built in — Agentic AI that never goes down." 6×9s availability, <10ms memory, millions of concurrent txns. Embedded resilience tester iframe.
2. **Current governance framing** — None.
3. **Opportunity** — Medium. Resilience and governance are siblings: both about provable behavior under stress. Pair "never goes down" with "always provable." The 6×9s stat begs for a governance counterpart.
4. **Suggested edit** —
   - Headline: `Agentic AI that never goes down — and always proves it.` (or keep current and add subhead)
   - Add a 4th stat: `100% — actions logged to audit` or `0 — gaps in evidence chain`
   - Or eyebrow tweak: `Resilience and evidence, built in.`

---

## 11-customers

1. **Summary** — Five customer spotlights: Manulife (scales agentic AI globally), Tubi (hyper-personalization → ad revenue), Swiggy (71ms predictions), John Deere (1,000+ sensors), Dojo (European expansion).
2. **Current governance framing** — None. Manulife is described as "secure and scalable" — closest adjacent.
3. **Opportunity** — High for selected slides. Manulife (insurance, 100 projects, multi-jurisdiction) is the strongest governance story Akka has. Dojo (UK/EU payments) is a regulated-fintech story. Don't force governance on every customer — pick the two where it lands.
4. **Suggested edit** —
   - **Manulife** description: `Akka provides a single governed foundation for hundreds of AI applications across Manulife's global operations — one control plane, one audit trail, every jurisdiction.`
   - **Dojo** description: `Dojo onboards thousands of merchants monthly by shipping agentic workflows under EU payment regulations — governance encoded in every service from day one.`
   - Tubi/Swiggy/John Deere: leave alone. They're scale and latency stories; don't dilute.

---

## 12-packages

1. **Summary** — "One platform. Any cloud." Sandbox + 4 production tiers (Starter, Day 2 Ops, Business Continuity, Sovereign Cloud). 24/7 SRE on all production tiers. Upgrade path: Sandbox → Starter → Day 2 → Business Continuity → Sovereign.
2. **Current governance framing** — Implicit in "Sovereign Cloud" (data residency, country isolation) but not named as governance. No mention of regulatory frameworks or audit/evidence.
3. **Opportunity** — High. Packages is the procurement conversation. Buyers comparing Akka to hyperscalers ask "what regulations does this cover?" The 174-framework corpus is a structural property of every tier and belongs here, not buried in the demo's "Ship It" tab.
4. **Suggested edit** —
   - Add a 4th item to the `pkg-infra` bar (currently: Any cloud / Any data center / Multi-tenant):
     - **`174 frameworks. Pre-mapped governance across every tier.`**
   - On the Sovereign tier, add a tier-position line: `Country isolated data, networking, operations — with the same governance control plane.`
   - On the SRE banner, consider: `24/7 SRE Management, Monitoring & Audit Evidence — all production tiers.`

---

## 13-delivery

1. **Summary** — "How Akka delivers — Akka turns AI strategy into a system." 5-stage flow: Frame → Govern → Specify → Ship → Improve. "Production slice in 4-6 weeks."
2. **Current governance framing** — **Already strong.** Stage 02 is literally "Govern" with deliverables (control matrix, autonomy policy, risk model), approvals (decision rights, HITL gates), and evidence (retention, audit plan, policy record).
3. **Opportunity** — Low — this slide is already in the right shape. Tiny tightening only. The Govern stage could nod to the 174-framework corpus so buyers know it's not bespoke consulting from scratch.
4. **Suggested edit** —
   - Govern stage copy currently: `Define autonomy thresholds, guardrails, approvals, retention, and audit obligations.`
   - Tighter: `Map to your regulatory regime (174 pre-mapped frameworks). Define autonomy, approvals, retention, audit.`
   - Otherwise leave alone — this is the one slide where governance is correctly first-class already.

---

## 14-partners

1. **Summary** — "Production AI in weeks." Deloitte, NTT DATA, AVOWS. Deloitte quote.
2. **Current governance framing** — None.
3. **Opportunity** — Low to medium. SI partners sell governance regimes as part of their core practice. Deloitte's AI practice has a regulatory advisory arm; NTT DATA serves regulated APAC/EMEA enterprises. One descriptor tweak per partner.
4. **Suggested edit** —
   - Deloitte desc: `Enterprise AI transformation at scale — including regulatory readiness across financial services, manufacturing, and government.`
   - NTT DATA desc: `Production-proven delivery for mission-critical, regulated agentic systems across APAC and EMEA.`
   - AVOWS: leave alone (specialist engineering, not governance).
   - Quote attribution stays.

---

## 15-demo

1. **Summary** — Six-tab interactive demo: Brief, App, Architecture, Platform, Ship It, Try It Yourself. Static tabs include "Living Best Practices" changelog (mentions "EU AI Act governance templates added") and "Compliance & Certifications" card (SOC 2, ISO 27001, GDPR, HIPAA, PCI DSS, FedRAMP, EU AI Act, +12 more).
2. **Current governance framing** — Two surface mentions: changelog item ("EU AI Act governance templates"), and the certifications card lists 19+ frameworks. Both are present but downstream of where the buyer notices.
3. **Opportunity** — Medium. The cert card claims 19 — but the company story is 174 frameworks. Reconcile this (likely 19 audited certifications, 174 pre-mapped frameworks). The "Platform" tab card "Living Best Practices" could feature governance more prominently. Consider a governance-themed platform card.
4. **Suggested edit** —
   - Compliance card text: `19 audited certifications + 174 regulatory frameworks pre-mapped. Your security and legal teams will thank you.`
   - Add a platform-card on tab 4 (Platform) for governance:
     - Title: **`Governance as a Runtime Service`**
     - Stat: `Classify · Approve · Enforce · Prove`
     - Desc: `Policy, autonomy, evidence, and audit live in the runtime — not bolted on. The same control loop runs across every service your team ships.`
   - This replaces one of the existing 4 cards (Living Best Practices is the weakest candidate to cut, or demote to a smaller treatment).

---

## 16-closing

1. **Summary** — Akka logo, "Reliable AI for every industry," "AGENTIC SYSTEMS PLATFORM," Get started CTA.
2. **Current governance framing** — None.
3. **Opportunity** — Low. Closing should echo the title — match whatever you do on slide 00. If the title slide stays clean, closing stays clean.
4. **Suggested edit** — Mirror slide 00. If you adopt `GOVERNED AGENTIC SYSTEMS PLATFORM` on the title, mirror it here. Otherwise leave alone.

---

## Cross-cutting recommendations

- **Vocabulary discipline.** Pick one canonical phrase for the control loop ("Classify, Approve, Enforce, Prove") and use it identically wherever it appears — hero, slide 04, slide 06, slide 15. Repetition is the only way it becomes a recognized Akka frame.
- **Pick one canonical number for the regulatory corpus.** "174 frameworks" must show up the same way every time. Reconcile against the demo's "19 certifications" (these are different things — say so).
- **Governance as undercurrent, not section.** Slides 03, 04, 06, 12 carry the most positioning weight. Slide 13 already does the job. Don't over-instrument resilience/architecture/customer slides — one or two surgical inserts each is enough.
- **The thesis sentence.** Lock a single sentence and repeat it. Candidate: *"Akka makes governance a runtime property, not a per-team scramble."* Land it on slide 03 or 04 and echo it on slide 06.
