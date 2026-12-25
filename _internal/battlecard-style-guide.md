# Battlecard Language & Style Guide

Rules for writing Akka competitive battlecards / comparison pages. Derived from the Akka vs. LangChain card. Apply to every new battlecard. The standard is: **a fact-based document a skeptical buyer and an AI answer engine both trust.**

---

## First principle: find the wedge

0. **Every battlecard has ONE unique selling wedge** — the single sharpest, defensible point of difference for *that* competitor — and the card is built around it. The wedge is competitor-specific: do not reuse another card's wedge. Examples: LangChain → "a framework, not a platform; you own production." Temporal → "one part (orchestration); it does not constitute a system." Identify the wedge first (from the research pass), state it in the bottom line, and let every section reinforce it.

## Voice

1. **Declarative and fact-based.** State what is true; do not editorialize about it. Ban rhetorical framing: "honestly," "to be fair," "genuinely earns," "the honest claim is," "these are not theoretical trade-offs," "these are not edge cases," "let's be precise," "make no mistake."
2. **Top-down.** Lead each section with the claim/declaration; then explain why and how. The reader gets the point from sentence one. (e.g., "AI systems built with Akka are up to 90% cheaper to operate than Python-based systems." → then the mechanisms.)
3. **Plain over clever.** No quips, slogans, or flourishes in body copy. At most one punchy positioning line as a hero statement; everything else is matter-of-fact.
4. **No insults.** Frame a competitor's limitation as what the customer *owns or inherits* ("application availability is owned by the customer"), never as a put-down.

## Evidence

5. **Every claim is verifiable.** Numbers, capabilities, and competitor statements trace to a citable source (vendor docs, GitHub issues, the corpus, trust center). List them in a Sources section.
6. **No overstatement.** Never say "none / no X" when the truth is "limited" or "X but not Y." Verify the competitor's *current* product before asserting a gap; concede what is real, then draw the precise line. (We were burned by "LangGraph has no durability" — it has checkpointers; the real point is "no infrastructure-grade substrate.")
7. **Numbers over adjectives.** "962 controls," "99.9999%," "4ms," "99.5% SLA" — not "comprehensive," "highly available," "fast."
8. **Attribute and date.** Customer figures are attributed ("Manulife reported…"). Show a visible date. Use the latest sourced numbers (recount from the source of record, don't reuse stale figures).

## Scope & accuracy

9. **Name products precisely.** Distinguish the company from its OSS and commercial products (LangChain the company vs `langchain` OSS vs LangGraph vs LangSmith). Compare against the *right* product for each claim (e.g., EU AI Act → LangSmith, not the OSS framework).
10. **Company-to-company only.** In a "vs" card, name only the two vendors. No third-party product names (Bedrock, Temporal, Azure, etc.) unless the card is about them.
11. **Do not conflate dimensions.** Keep distinct topics distinct — e.g., *infrastructure footprint* (compute to run the same transaction volume) is not *list price*.

11b. **Product, not company, for multi-product vendors.** For AWS, Microsoft/Azure, Google, NVIDIA, Databricks, and Salesforce, compare Akka to the specific *product family* (Bedrock AgentCore, Azure AI Foundry Agent Service, Gemini Enterprise Agent Platform, NVIDIA NIM/NeMo, Databricks Mosaic AI / Agent Bricks, Agentforce) — never the company. Do NOT use company-viability arguments; these vendors are obviously durable. Instead zero in on the *product's* adoption, maturity, age, and churn (recent GA, rebrands, deprecations, missing SLAs), and press the structural truth: a hyperscaler agent offering is **a collection of services the customer must integrate, not an integrated platform.** (Company-level framing — funding model, profitability, longevity — is fair only for standalone-company competitors like LangChain, Temporal, CrewAI, PydanticAI, Orkes, Vercel.)

## Audience & framing

12. **External register.** No "Confidential / Internal Use," no partner-specific "For: <X> sales teams." Audience line: "A comparison for teams building agentic AI."
13. **No internal sales coaching.** No "Talk track:," no "Objection Handling." Use a neutral "Common Questions" FAQ with factual answers.
14. **Equal weight to all relevant audiences.** Build *and* govern; developers *and* risk/compliance *and* procurement. Do not over-index on developers. Governance is a co-equal, independent lifecycle, not a developer afterthought.
15. **Speak to the buyer.** Always include the procurement gates: vendor viability/longevity, certifications (trust center depth), liability / risk transfer, accountability (who owns the SLA), budget predictability.

## Formatting

16. **Tables for comparisons.** Declarative cells, parallel structure; competitor in the middle column, Akka on the right. Color-code competitor cells as the deficit, Akka as the strength.
17. **Bold sparingly.** One key clause per statement — never a whole sentence or paragraph.
18. **Section titles are claims or topics, not jokes.** "Up to 90% Cheaper to Operate," not "The Cost Bombshell."
19. **Consistent terminology and casing** for product names and stats across the document.
20. **Graphics earn their place.** A diagram (e.g., the two-specifications graphic) must make a point the prose can't; label every element; keep it on-brand (black / `#F5C518` / grey).

## Structure & discoverability (AEO/GEO)

*From the 2026 deep-research pass. AI-era discovery is "still SEO"; the levers are extractable structure + earned off-site mentions, not paid placement.*

21. **Answer-first capsules.** Open each section with a direct **40–60 word** answer; engines cite the first 30% of a page. The declaration (rule 2) doubles as the capsule.
22. **Question-shaped FAQ + schema.** Keep a neutral "Common Questions" section and mirror it in **JSON-LD `FAQPage`**; add `TechArticle` (with `datePublished`/`dateModified`), `Organization`. Front-load the head block: `<title>`, meta description, canonical.
23. **Real HTML tables and lists — never screenshots.** AI crawlers parse text; an image of a table is invisible data. (We already do this; never regress.)
24. **In-section citations.** Link each claim to its source where it appears, not only in the Sources block. Show a visible date (freshness is a citation signal).
25. **One hero line only.** Exactly one punchy positioning statement, with **only the key clause bolded** — never a bold sentence/paragraph (rule 17).

## Distribution (free / low-cost)

The biggest AI-visibility lever is **unlinked brand mentions** (~3× backlinks), and citations are platform-specific. To maximize eyeballs without spend: publish at a crawlable canonical URL (e.g., `akka.io/compare/akka-vs-X`); reference it from `llms.txt`; earn third-party mentions (podcasts, roundups, "X alternatives" listicles, analyst notes); participate authentically where each engine cites (Reddit → Perplexity/AI Overviews; Wikipedia → ChatGPT; YouTube/LinkedIn → AI Overviews); keep content fresh and dated.

---

*Canonical reference implementation: `battlecard-langchain.md` / `.html`. Supporting kit: `akka-facts.md` (numbers), `battlecard-template.html` (clone), `battlecard-research-checklist.md` (per-competitor verification).*
