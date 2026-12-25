# Battlecard Research & Verification Checklist

Run this for every new competitor BEFORE drafting. The card is only as defensible as this pass. Every claim about the competitor must trace to *their own* sources (docs, pricing, GitHub, filings). Apply the accuracy bar from `battlecard-style-guide.md` (rule 6: no overstatement).

## 1. Product scope — what do they actually sell?
- [ ] Distinguish the **company** from its **OSS** and **commercial** products. Name each precisely.
- [ ] For each claim, identify the *right* product to compare against (e.g., governance → the observability/eval product, not the OSS lib).
- [ ] Latest version + release date + stability/breaking-change policy.

## 2. Reliability & SLA
- [ ] Do they publish a numeric **availability SLA**? For what (control plane / app / API)? Measurement period, credits. (Verify on their support/SLA page — don't trust a search summary.)
- [ ] HA/DR posture: active-active? RTO/RPO? Who owns it — vendor or customer?
- [ ] State/durability model and its latency (e.g., external DB checkpoints vs in-memory).

## 3. Stability (the "is it production-reliable" evidence)
- [ ] Search their GitHub for **serious, open, maintainer-confirmed defects** in the production-critical layer (state loss, memory leaks, deadlocks, persistence failures, data loss). Cite issue #s, state, dates. Cite only OPEN issues; flag closed ones.
- [ ] NOT raw issue volume (that tracks adoption). Specific severe defects only.

## 4. Cost model
- [ ] Pricing model: per-seat / per-trace / per-token / per-run / consumption / fixed. Get exact numbers from their pricing page.
- [ ] Separate **infrastructure footprint** (compute to run the workload) from **list price** — never conflate (style rule 11).
- [ ] What separate services must the customer provision and operate?

## 5. Governance / EU AI Act
- [ ] What do they actually provide (tracing, evals, HITL, residency, certs)? Read their own EU AI Act / compliance material — concede what's real.
- [ ] The wedge is usually **observe/evaluate vs enforce-inline**, plus gaps they leave to the customer (immutable logs, pre-deployment classification, sign-offs, sealed artifact).

## 6. Certifications & trust (procurement gate)
- [ ] Their published certifications/trust center depth vs Akka's 19 standards (trust.akka.io). This often decides enterprise deals.

## 7. Vendor viability
- [ ] Founded, funding, valuation, profitability, ownership. Frame longevity/support risk vs Akka (profitable; Dell Technologies Capital; 18 yrs; 100k deployments).

## 8. Output rules
- [ ] Company-to-company only — no third-party product names in the card.
- [ ] Pull all **Akka** facts from `akka-facts.md` (don't re-derive).
- [ ] Every competitor claim has a source in the Sources section; date the doc.
- [ ] Draft from `battlecard-template.html` + the §-blueprint; write in the style guide voice.
- [ ] Render: headless Edge `--print-to-pdf`. Verify layout. Add JSON-LD (TechArticle + FAQPage), title, meta description, canonical.
