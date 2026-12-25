# Presentation Product Family Alignment Plan

Date: 2026-07-18
Status: planning only

## Purpose

Capture the agreed deck alignment work before implementation.

The shortened Akka platform overview deck is now the primary routing deck. It should stay
simple. The product decks should connect back to it with one consistent family slide before
their closing slide.

## Positioning Authority

Use the merged positioning files as the source of truth:

- `llms/llms.txt`: concise public positioning index
- `llms/llms-master.txt`: full internal positioning overview
- `llms/llms-update-approved-notes.md`: approved updates around runtime-native evaluation,
  runtime evidence, TCO, and buyer language

Core positioning line:

Akka is the only platform where the runtime that executes the agent is also the runtime
that governs it - inline, durably, non-sampled, and identically in dev and prod.

Core platform promises:

- Never Fail
- Self-Governing
- Self-Improving
- For Every Team

## Existing Deck Surfaces

Primary deck surfaces found in the repo:

- Shortened platform overview: `akka-overview/index.html`
- Long sales/platform deck: `sales-presentation/builder/slide-registry.json`
- Akka Specify deck: `sales-presentation/builder/specify-registry.json`
- Token Shredder short deck: `sales-presentation/builder/token-shredder-6-registry.json`
- Token Shredder long deck: `sales-presentation/builder/token-shredder-registry.json`
- Akka Verify standalone deck/page: `akka-verify/index.html`

## Non-Goals

- Do not restructure the shortened platform overview deck.
- Do not add a dense architecture slide to the shortened platform overview unless explicitly
  requested later.
- Do not turn Akka Specify into a pure services/delivery deck.
- Do not split Akka Specify into different builder paths. All audiences use the same Specify
  path.
- Do not make broad Verify copy changes as part of the first pass.

## Shortened Platform Overview Deck

Constraint:

Keep the existing shortened platform deck intact except for adding product routing.

Recommended addition:

Add a lightweight product routing slide near the end, before the final package/CTA section.

Suggested slide title:

One platform. Four paths.

Suggested routes:

- Build on Akka: create production agentic systems directly on the platform.
- Akka Specify: spec-driven development, modernization, and delivery technology built into
  the enterprise SDLC.
- Akka Verify: runtime-native evaluation, enforcement, evidence, and governance.
- Token Shredder: runtime evidence used to lower model cost without lowering quality.

Design requirement:

This should be a simple routing slide, not a new explanation-heavy architecture slide.

## Shared Product Family Slide

Requirement:

Akka Specify, Akka Verify, and Token Shredder must all end with the same family-positioning
slide immediately before their product-specific closing slide.

Purpose:

Make it clear that each product is part of the Akka Agentic AI Platform family.

Suggested title:

Part of the Akka Agentic AI Platform.

Suggested platform line:

One runtime. One evidence record. One governance model.

Suggested family cards:

- Build on Akka
- Akka Specify
- Akka Verify
- Token Shredder

Behavior:

- The current product should be visually highlighted.
- The wording and layout should be identical across all three product decks.
- Only the active highlight changes per deck.
- The slide should appear before the closing slide, not replace the closing slide.

## Akka Verify Deck Plan

Current state:

Akka Verify is mostly complete as-is.

Keep:

- Title: Akka Verify - AI, under control.
- Evaluate / Enforce / Govern framing.
- Working agent vs. production-ready agent framing.
- Runtime evidence story.
- Akka agents plus third-party agents.
- Trace, policies, evaluations, guardrails, sanitizers, HITL, audit and attestation.
- On-Akka vs. off-Akka comparison.

First implementation pass:

- Add the shared product family slide before the existing close.
- Do not make other strategic copy changes in this pass.

Later optional cleanup:

- Standardize regulation/control counts after source-of-truth numbers are decided.

## Akka Specify Deck Plan

Strategic change:

Akka Specify should be elevated from "Akka delivers everything for you" to a two-pronged
story:

1. Akka Specify as platform capability.
2. Akka Specify as Akka's packaged delivery capability.

Primary positioning:

Akka Specify is the spec-driven system development and modernization layer of the Akka
Agentic AI Platform. It is the technology and methodology baked into Akka's structure that
makes agentic system delivery consistent, repeatable, governed, and part of the enterprise
SDLC.

Secondary positioning:

The same Specify technology also powers Akka's ability to deliver the whole system for a
customer in one packaged engagement.

Important clarification:

Do not introduce separate builder paths. ML engineers, pro-code engineers, product teams,
business analysts, and citizen developers all participate through the same Specify path.
The differentiation is not "different paths"; it is that the same path lets different
participants contribute evenly and safely.

Reuse as many existing slides as possible.

Recommended reuse:

- `sp-00-title`: keep; update headline if needed to "Spec-driven production AI."
- `sp-03-what`: keep structure; rewrite to define Specify first as a platform capability.
- `sp-04-specs`: keep; this becomes the anchor slide.
- `sp-05-weeks`: keep; reframe as repeatable spec-driven delivery, not only services speed.
- `sp-06-smart`: keep; connect to improvement policy, eval loops, and Token Shredder.
- `sp-07-runs`: keep.
- `sp-02-choice`: keep but move later; use it to explain the delivery-package alternative
  to labor-led/FDE delivery.
- `sp-08-price`: keep only for the packaged Akka-delivered motion.
- `sp-09-platform`: keep or replace with architecture proof showing how specs become
  platform artifacts.
- `sp-10-close`: keep.

Recommended flow:

1. Title
2. What Specify is: spec-driven production AI
3. Six specs become one governed system
4. What the specs generate: agents, workflows, APIs, UI, memory, integrations, guardrails,
   evals, HITL/HOTL, tests, evidence
5. Enterprise SDLC integration: versioned specs, review, CI/CD gates, evaluations,
   governance posture, release evidence
6. Modernization: existing systems and workflows can be specified, regenerated, governed,
   and improved through the same path
7. Delivered in weeks: consistency comes from platform machinery and methodology
8. Stays smart: improvement policy, runtime feedback, evaluations, optimization
9. Runs in your environment
10. Akka can deliver it for you: packaged delivery option
11. One fixed package: pricing/included components for the delivered option
12. Shared product family slide
13. Close

## Token Shredder Deck Plan

Recommended primary deck:

Use the short Token Shredder deck as the main version. The long deck should function as
appendix or technical expansion.

Keep:

- Target, grade, train, prove, promote.
- Cost per verified task.
- Any-agent support.
- Stronger economics when agents run on Akka.
- 90-day optimization assessment.

Strategic positioning:

Token Shredder is the Self-Improving product path. It uses evaluated production traffic
and runtime evidence to lower model cost while protecting quality.

Connection to platform:

The same runtime record used by Verify to prove behavior becomes the feedback source for
model optimization and routing.

Main caution:

Avoid positioning Token Shredder as generic model serving or a standalone RL platform.
Position it as Akka-governed model optimization using evaluated production traffic.

Required addition:

Add the same shared product family slide before the close.

## Agentic System Stack Graphic

Current artifact:

- `system-oversight-slide.html`
- `system-oversight-slide-blueprint.html`

Recommended use:

Do not add the full dense graphic to the shortened platform overview unless explicitly
requested. It would make the overview less simple.

Best primary placement:

Use the full Agentic System Stack graphic as an architecture/proof slide in the Akka
Specify deck, after the slide explaining what specs generate. It helps show the layers
Specify creates and governs.

Secondary use:

Create cropped or highlighted variants later:

- Verify: highlight system oversight, governance/policy, identity/security,
  observability/evals/economics, and the runtime evidence path.
- Token Shredder: highlight loop runtime, models/inference, evaluations, training, and
  economics.
- Platform overview: use only if a deeper technical branch is needed.

## Claim Normalization Requirements

Before implementing final deck copy, decide and standardize these claims:

- Regulation count: currently seen as 174, 186, 189, and 191.
- Control count: currently seen as 704 and 962, plus 574 with financial penalties.
- Company age: "18 years" and "20 years" both appear.
- Fortune 500 usage: 25% and 1/3 both appear.
- Token savings: Token Shredder says up to 80%; `llms-master.txt` also references up to
  70% fewer tokens in AdaptiveML wording.

Recommendation:

Use durable phrasing where possible:

- Since 2007, rather than a changing year count.
- Standardized regulation/control corpus numbers from the latest approved source.
- "Up to 80%" for Token Shredder only if that remains the approved product claim.

## Implementation Sequence

1. Review and approve this plan.
2. Confirm standardized claim numbers.
3. Add product routing slide to shortened platform overview.
4. Add shared product family slide to Verify and review it.
5. Reposition Specify using the existing slide inventory first.
6. Add shared product family slide to Specify.
7. Add shared product family slide to Token Shredder short deck.
8. Decide whether the long Token Shredder deck remains a full deck, appendix, or is retired.
9. Decide where the Agentic System Stack graphic is used in Specify and whether cropped
   variants are needed later.

## Open Decisions

- Exact wording for the shared product family slide.
- Whether "Build on Akka" should appear as a family card alongside the three named products.
- Whether the Agentic System Stack graphic should become a slide inside Specify or remain a
  standalone reference until the Specify deck is rewritten.
- Whether to keep both Token Shredder deck variants.
- Whether the long 17-slide sales deck should remain a source/appendix deck or be rebuilt
  around the shortened overview plus product-router model.
