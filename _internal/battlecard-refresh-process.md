# Monthly Battlecard Refresh Process

Battlecards decay — competitors rename products, publish new SLAs, change pricing, raise money, ship features, and add certs; Akka's own corpus and customers grow. Run this **once a month** (first week) to keep every card accurate and freshly dated (freshness is also an AI-citation signal — see the style guide's AEO section).

Optionally automate the reminder with `/schedule` (a recurring cloud agent that opens this checklist).

---

## Step 1 — Refresh `akka-facts.md` (source of truth)

Re-verify these Akka figures and update `akka-facts.md` with the date:

| Fact | Where to re-check | Volatility |
|------|-------------------|------------|
| Regulations / controls / financial-penalty counts (189 / 962 / 574) | Recount from `../explainability/framework/regulations/` (the corpus-watch monthly scan tracks deltas) | **High** — grows monthly |
| Certifications count + list (19 standards) | trust.akka.io | Medium |
| Performance (10T vs 2T tokens/core; ~80% less compute; 4ms/10ms; Manulife 300% / 30–50%) | akka.io/blog/go-slow-to-go-fast; akka.io/platform-overview | Low–medium |
| Customer stats (Manulife 2,000/100; Tubi 5B tok/s; Swiggy 71ms; John Deere 1,000+; Verizon 750%, 6s→2.4s) + new logos | akka.io/customer-stories | Medium |
| SLA / RTO / RPO (99.9999% / sub-1-min / zero-byte) | akka.io/platform-overview | Low |
| Product names (Akka Specify, Akka Verify); service tiers | akka.io | Low |
| Business: profitability; Dell Technologies Capital relationship; any new funding | akka.io / press | Low |
| EU AI Act penalty amounts + enforcement dates; 10-yr Art. 72 retention | EU AI Act trackers | Low |

**Recount commands** (controls / financial penalties) are in `battlecard-research-checklist.md` §3 / the corpus scan.

## Step 2 — Re-verify each competitor (deltas only)

For every card, re-run the volatile rows of `battlecard-research-checklist.md`. The fields that move month-to-month:

- **Product name / rebrands** — e.g., Vertex AI → Gemini Enterprise Agent Platform. Check for renames, mergers, deprecations.
- **Published SLA / RTO / RPO** — these change (Temporal went 8-hr RPO → sub-1-min). Read their SLA/HA page, not a summary.
- **Pricing model + numbers** — new tiers, per-unit changes, new meters.
- **New GA capabilities** — did they add agents, memory, governance, durability that narrows a wedge?
- **Certifications** — new entries on their trust/security page.
- **Funding / valuation / profitability / layoffs / acquisition** — viability for standalone vendors; for big-vendor products, track *product adoption/maturity* signals instead (rule 11b).
- **Serious open stability defects** — re-scan their GitHub (open, maintainer-confirmed; cite issue #s).

Record deltas; if a wedge is materially narrowed, re-confirm the card's wedge still holds.

## Step 3 — Update the cards

For each card with a changed fact:
- Update the figure + its **Sources** line.
- Bump the visible date ("Month YYYY") and the JSON-LD `dateModified` (and `datePublished` only on first publish).
- If a competitor renamed a product, update title/meta/canonical/headings.

## Step 4 — Re-render, regenerate, publish

- Re-render changed cards: headless Edge `--print-to-pdf`; verify layout.
- Regenerate the landing page: `py build-index.py`.
- Commit per-card (clear messages) and `git push origin main`.

## What rarely changes (spot-check, don't re-research)

House CSS/template, the EU AI Act framework structure, Akka's three core innovations, the person/process-attached taxonomy. Confirm at a glance; don't burn the budget re-verifying.

---

*Inputs: `akka-facts.md` (Akka truth), `battlecard-research-checklist.md` (per-competitor method), `battlecard-style-guide.md` (voice + AEO), `battlecard-roadmap.md` (wedges).*
