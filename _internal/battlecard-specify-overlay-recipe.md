# Akka Specify Delivery Overlay — Battlecard Recipe

The record of the changes made to `battlecard-langchain.md` / `.html` when the **Akka Specify (delivery)** pillar became foundational. Use this as the checklist when re-evaluating each of the other battlecards individually.

**Date started:** 2026-07-02. **Worked example:** `battlecard-langchain.*` (the canonical reference implementation).

---

## 0. The lens

Positioning stands on **two pillars**: the **Akka Agentic Platform** and **Akka Specify** (the delivery angle). Every battlecard was built almost entirely on Pillar 1 (platform vs. the competitor's parts). The overlay adds Pillar 2 as a foundational frame, not a footnote:

> The competitor sells parts/products you assemble, run, and own. Akka sells the platform **and**, through **Akka Specify**, the finished governed system **delivered and operated as a guaranteed outcome** — in weeks, for one fixed price. The competitor has no delivery model; the only alternative to DIY is a **labor-led integration engagement** billed for effort, not the outcome.

Source of the delivery language: the Akka Specify sales deck (`sales-presentation/slides/sp-*`) and `llms.txt` / `llms-full.txt`. Canonical delivery vocabulary:

- **"A guaranteed outcome, not a project."**
- **Weeks, not quarters** · **one fixed price** (platform + infrastructure + tokens + training + delivery + operations) · **delivered and operated** · **kept up, safe, and improving.**
- The **FDE contrast** (deck sp-02 "THE CHOICE"): *labor-led delivery* (staff augmentation, forward-deployed engineers, 3–12 months, time-and-materials, you inherit the system and its ops, **effort guaranteed / outcome not**) **vs.** *spec-driven delivery* (you provide specifications, Akka delivers and runs it, weeks, one fixed price, **outcome guaranteed**).
- **UP / SAFE / SMART / FIXED** benefit pillars; **SMART** = continuous eval + reinforcement learning + distillation (up to 80% lower token cost, higher accuracy over time).
- Precise naming: **Akka Specify** = the delivered/operated offering (spec-driven *delivery*). **Spec-driven development** = the self-build path. Do not use "Akka Specify" for the self-build path.

---

## 1. The improvements made to the LangChain card (apply the equivalent to each card)

### P0 — Foundational
1. **Hero (one-liner).** Extended the proven wedge line with a delivery clause: "…Akka owns all of it under a contractual SLA — **and Akka Specify can deliver and run the entire governed system for you as a guaranteed outcome.**" One hero line, one bolded clause (style rules 17/25).
2. **New Section 2 — "Two Ways to Production: Build It, or Have It Delivered."** Answer-first capsule + a `cmp-table` porting the deck's sp-02 choice (Model / Who does the work / Timeline / Billing / Afterward / Guarantee), competitor-as-`bad`, Akka-as-`good`. Closing paragraph anchored to the competitor's own shared-responsibility posture. **All sections after it renumbered +1.**
3. **At-a-Glance table — 4 new rows near the top:** *How you reach production* · *Commercial model* · *Outcome guarantee* · *Improves after go-live*; merged availability into *Who owns & operates it*.
4. **Stat tiles reframed** to lead with delivery: `99.9999%` / `Weeks` / `Fixed` / `90%`.

### P1 — Reinforcement
5. **"Akka Delivers Parts" section:** added a **Delivery & operation** row and folded build-and-operate labor into the pricing row; closing line now says Akka Specify "will build, deliver, and run the whole system for you."
6. **Availability section:** added a **Who operates it** row (Akka SREs, 24/7) and "owns *and operates*" in the prose.
7. **Cost section retitled** "Cheaper to Operate — and It Keeps Getting Cheaper"; added the **SMART / self-improvement** subhead (Akka Verify: continuous eval + RL + distillation, up to 80% lower token cost) — kept distinct from the static 90%-infra number (style rule 11). Reconciled pricing to **"one fixed price"** (was "fixed annual fee").
8. **"Two Lifecycles" section retitled** "One Certified System — Built, Governed, Delivered, and Run"; spec-graphic hub foot now `generates · tests · governs / runs · operates`, output card ttl "Built, governed, delivered & run", output bullet "Delivered, deployed, and operated for you"; prose says Akka "generates, tests, governs, **runs, and operates**" and calls out the delivery model as something the competitor lacks.
9. **Buyer table — new "Delivery & outcome" row** (effort vs guaranteed outcome); budget row notes "plus build-and-operate labor."
10. **FAQ — 2 new questions:** *"We don't have a team to build this — what are our options?"* and *"How is Akka Specify different from hiring an integrator to build our [X] app?"* Relabeled the two FAQs that conflated "Akka Specify" with self-build → **spec-driven development** (dev = self, hours; Specify = delivered, operated).

### P2 — Precision & housekeeping
11. **Naming precision** everywhere: Akka Specify = delivered offering; self-build = spec-driven development.
12. **Head/meta/JSON-LD:** description mentions delivery; `dateModified` → 2026-07-02 (keep `datePublished`); `about` += "Akka Specify", "spec-driven delivery"; FAQPage JSON-LD mirrors the two new Q's and the relabels.
13. **Date bump** June → **July 2026** (title-block + footer).
14. **Sources:** added the **Akka Specify (spec-driven delivery)** source line (akka.io / llms.txt: guaranteed outcome, one fixed price, weeks, RL + distillation up to 80% lower token cost).

---

## 2. Reusable copy blocks (swap `[Competitor]` / `[product]`)

**Two-Ways choice table** (competitor = `bad`, Akka = `good`):

| | With [Competitor] | With Akka Specify |
|---|---|---|
| Model | Self-build, or a labor-led integration engagement | You provide the specifications |
| Who does the work | Your engineers, or forward-deployed / staff-augmentation contractors | Akka generates, governs, delivers, and runs the system |
| Timeline | Months, by construction | Weeks, not quarters |
| Billing | Time-and-materials, plus metered platform parts | One fixed price |
| Afterward | You inherit the system and its operations | Kept up, safe, and improving — operated by Akka |
| Guarantee | Effort is guaranteed; the outcome is not | The delivered outcome is guaranteed |

**At-a-Glance delivery rows:** *How you reach production* · *Commercial model* (one fixed price — platform, infrastructure, tokens, training, delivery, operations) · *Outcome guarantee* · *Improves after go-live* (continuous eval + RL + distillation, up to 80% lower token cost).

**Buyer row:** *Delivery & outcome* — "Self-build or a T&M integrator; effort is guaranteed, the outcome is not" vs "Akka Specify delivers and operates the system for one fixed price; the outcome is guaranteed."

---

## 3. Guardrails (do not regress the style guide)

- **Company-to-company only (rule 10).** The deck names the labor-led camp via logos (Palantir, OpenAI, AWS, Microsoft, Anthropic). **Battlecards must not.** Frame the FDE contrast only by *category* — "labor-led integration," "forward-deployed engineering," "staff augmentation," "time-and-materials." Never name an integrator.
- **Keep the competitor's own wedge (rule 0).** The overlay is additive; it does not replace each card's unique wedge. LangChain stays "framework vs platform / you own production," now capped by the delivery knockout. Do the same per card.
- **One hero line, one bolded clause** (17/25). **Numbers over adjectives** (7). **Answer-first capsules** (21). **Do not conflate dimensions** (11): static 90%-infra ≠ dynamic distillation token-cost ≠ list price.
- **Verify, don't overstate** (6): "one fixed price," "guaranteed outcome," "weeks," and the 80%-distillation number all trace to llms.txt / the deck — cite them.

---

## 4. Per-competitor tailoring (the delivery angle sharpens differently)

- **Standalone-company frameworks (LangChain, CrewAI, PydanticAI, LlamaIndex, n8n, Vercel AI SDK):** strongest delivery contrast — pure DIY, no delivery model at all; the FDE/labor alternative lands hard. Mirror the LangChain treatment closely.
- **Orchestration-only (Temporal, Orkes):** the wedge is "one part, not a system"; delivery reinforces it — Akka delivers *the whole system*, they deliver a component you still assemble, staff, and operate.
- **Hyperscaler / multi-product platforms (AWS Bedrock AgentCore, Azure AI Foundry, Google Gemini Enterprise, NVIDIA NIM/NeMo, Databricks Mosaic/Agent Bricks, Salesforce Agentforce):** company-viability arguments are off-limits (rule 11b). The delivery contrast becomes "a collection of services **plus** the integration labor (yours or a systems-integrator's) to assemble them — vs. Akka Specify delivering and operating the finished governed system as a guaranteed outcome." Emphasize integration burden + no single accountable delivery owner.
- **service-tiers card:** this is where the fixed-price/all-in commercial model and the delivered-and-operated tiers belong in most detail.

---

## 5. Backlog for the other cards

Re-evaluate individually, applying §1 (adapted via §4) and honoring §3:

`temporal` · `azure-ai-foundry` · `aws-bedrock` · `google-gemini-enterprise` · `nvidia` · `databricks` · `salesforce-agentforce` · `crewai` · `llamaindex` · `n8n` · `vercel-ai-sdk` · `pydantic-ai` · `orkes` · `service-tiers`

Each card: markdown + HTML (reuse its existing head/CSS verbatim; swap body) + refresh the JSON-LD `dateModified`, date stamp, and Sources. The stale `.pdf` next to each card is regenerated separately (print-to-PDF) — flag it as out of date until re-exported.
