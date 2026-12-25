# Tessl: competitive research (as of 2026-11-17)

Scope: Tessl (tessl.io), founded by Guy Podjarny (Snyk founder), London. Every claim carries a date and a source.
Claims marked **[unverified]** come from one secondary source or could not be checked against a primary source.
Pages were read through a summarising fetch tool, so short quotes are reproduced as returned and should be spot-checked before external use.

## 1. Company and funding

| Date | Event | Source |
|---|---|---|
| 2024-04 | $25M seed, led by boldstart and GV | https://tech.eu/2024/11/14/snyk-founders-new-venture-tessl-raises-125m-for-ai-software-development/ |
| 2024-07-06 | Tessl announced as an "AI Native Software Development" startup ("AI is built-in, not bolted on") | https://tessl.io/blog/announcing-tessl-the-ai-native-development-startup/ |
| 2024-11-14 | $100M Series A led by Index Ventures (Accel, GV, boldstart), $125M total; valuation reported at about $750M; no product on sale yet | https://techcrunch.com/2024/11/14/tessl-raises-125m-at-at-500m-valuation-to-build-ai-that-writes-and-maintains-code/ , https://fortune.com/2024/11/14/tessl-funding-ai-software-development-platform/ |

No later funding round was found. **[unverified: absence]**

## 2. Product timeline

| Date | Product event | Source |
|---|---|---|
| 2025-09-16 | **Tessl Spec Registry** (open beta, free; 10,000+ "usage specs" for open-source libraries to stop API hallucinations and version mix-ups) and **Tessl Framework** (closed beta, access by request) launched | https://tessl.io/blog/announcing-tessls-products-to-unlock-the-power-of-agents/ , https://tessl.io/blog/tessl-launches-spec-driven-framework-and-registry/ (2025-09-23) |
| 2025-10-15 | Birgitta Böckeler (Thoughtworks, martinfowler.com) hands-on review of Kiro, Spec Kit and Tessl Framework | https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html |
| 2026-01-29 | **"Skills on Tessl"**: package manager for agent skills, review and task evals, registry of evaluated skills (2,000+ reviewed), org management. Post does not mention the spec Framework | https://tessl.io/blog/skills-are-software-and-they-need-a-lifecycle-introducing-skills-on-tessl/ |
| 2026-01 onward | Repositions as an "Agent Enablement Platform" (security and governance, standardisation and reuse, continuous optimisation) | https://codemyspec.com/blog/tessl-review , https://www.ai.engineer/orgs/tessl **[secondary]** |
| 2026-03 | Snyk partnership: security score on every public skill | https://rywalker.com/research/tessl **[secondary]** |
| 2026-06-01/02 | AI Native DevCon London; Podjarny keynote: skills as versioned, tested, owned software | https://rywalker.com/research/tessl **[secondary]** |
| 2026-06-27 | **Tessl Agent** announced for AI Engineer World's Fair (July 2026): mines PRs, agent sessions and tickets for repeated errors, opens improvement PRs, turns recurring patterns into automations deployed through GitHub Actions. "Tessl Agent makes your agents more autonomous over time." Docs list it as open beta | https://tessl.io/blog/see-you-at-ai-engineering-worlds-fair-2026 , https://docs.tessl.io/ |
| 2026-09-21 | SOC 2 Type II audit completed (auditor A-Lign); trust center at trust.tessl.io | https://tessl.io/blog/tessl-is-soc-2-type-2-compliant |
| 2026-11-06 | **Software Factory platform**: skills, "loops" (repeatable workflows of skills), verifiers, evals; starter loops Ticket-to-PR, Code Review, Vulnerability Remediation (with Snyk). Self-reported: 80% of a week's PRs needed no human hand-edit; cost per PR $75 to $13 **[vendor claim, unverified]** | https://sdtimes.com/?p=61713 , https://www.devopsdigest.com/tessl-launches-software-factory-platform |

**Current homepage (fetched 2026-11-17)**: "Build your software factory, one skill at a time"; "Your control plane for agent context". Concepts: Skills, Loops, Factory, Registry, Tessl Agent, Evals. Agent-agnostic (Claude Code, Cursor, Codex, Antigravity, Copilot), bring-your-own-model. https://tessl.io/

**Framework GA**: no GA announcement was found. Secondary reviews say the Framework was still closed beta in mid-2026 (about nine months) and JavaScript-only in practice. https://codemyspec.com/blog/tessl-review **[secondary]**. The current docs (https://docs.tessl.io/) show no spec framework, `tessl build` or `@generate`; spec-driven development now appears as an installable steering tile, `tessl-labs/spec-driven-development` (https://tessl.io/registry/tessl-labs/spec-driven-development), not as a code generator. Whether the Framework is discontinued or only de-emphasised: **[unverified]**.

**Pricing (fetched 2026-11-17)**: Free ($0, 1,000 credits/month); Team ($100/month, 5,000 credits); Enterprise (custom: install/publish policies, mandatory org skills, audit logs, SAML SSO, BYOK on request, **single-tenant and self-hosted deployment**, EU data residency on request, custom SLAs). https://tessl.io/pricing . The self-hosted option is listed but not described anywhere found **[scope unverified]**.

## 3. Thesis

- **Spec-centric, not code-centric.** Podjarny, episode 1 of the AI Native Dev podcast and talks: software development "will move from code-centric to spec-centric"; "We'll move from making the requirements disposable to them being central and long-lived." https://www.computing.co.uk/event/2025/ai-native-development-no-code-no-problem
- **Code is disposable / a liability.** "Code is debt. Code is a liability that you then need to maintain." (Dec 2024 podcast) https://tessl.io/podcast/live-2024-year-in-review-ai-innovations-and-predictions-with-guy-podjarny . GV interview (2026-03-18): "software code itself is becoming disposable"; what matters is "the human-created intent and guardrails that guide coding agents"; agents are "frustratingly unreliable" and must be onboarded and continuously trained. https://gv.com/news/guy-podjarny-interview-tessl-ai-software-development
- **Maintenance as the core problem.** "How do you evolve and track software that changes an order of magnitude faster?" (2024-07-06) https://tessl.io/blog/announcing-tessl-the-ai-native-development-startup/ . The 2024 framing was AI that "writes and maintains code" (TechCrunch headline above).
- **Revision: specs were too narrow.** Podcast episode 100 retrospective (2026-04-14): the spec-centric prediction was "directionally correct but insufficiently broad"; specs capture only part of what a good developer contributes (quality vs speed judgments, testing, infrastructure). Emphasis moved to context engineering and skills, from "speaking the program" to "speaking the programmer". https://tessl.io/podcast/101/
- **Skills are software.** "Skills are more than markdown: they're the next unit of software, and they need professional developer tooling" (2026-01-29). https://tessl.io/blog/skills-are-software-and-they-need-a-lifecycle-introducing-skills-on-tessl/
- **Verification follows autonomy.** "Verification is the fundamental accompaniment of increased agent autonomy" (2026-11-06). https://sdtimes.com/?p=61713
- Guest view hosted on Tessl's blog (2026-10-07, Simon Martinelli): specs should be system use cases plus a domain model; "The source of truth is the spec plus the harness, not one lucky output." https://tessl.io/blog/spec-driven-development-works-when-specs-are-system-use-cases

## 4. What a spec is, generation, tests

From the September 2025 Framework (https://tessl.io/blog/tessl-launches-spec-driven-framework-and-registry/ and Böckeler, https://martinfowler.com/articles/exploring-gen-ai/sdd-3-tools.html):

- A spec is a markdown file in `specs/` with three parts: a **description** of the component, a list of **capabilities each linked to a test**, and a **public API**. Specs can import other specs.
- **Usage specs** (the Registry) describe how to use a specific library version, plus team rules (tech stack, internal APIs, security policies).
- Tags: `@generate` (generate code from the spec), `@describe` (spec documents existing code), `@test` (generate tests).
- `tessl build` generates code; output carries a "GENERATED FROM SPEC - DO NOT EDIT" header. `tessl document --code` reverse-engineers a spec from an existing file.
- Böckeler: Tessl was the only tool of the three aiming at **spec-anchored** and exploring **spec-as-source**. Observed a **1:1 mapping of spec file to code file**, JavaScript output, and **non-deterministic regeneration** (same spec, different code; more specific specs improved repeatability).
- Tests are the guardrail: each capability is tied to a test; tests protect existing behaviour when code is regenerated.

The current form (2026) is a steering tile: markdown specs with YAML frontmatter whose `targets` point at files, linked to the tests that verify each requirement; the agent is told to write a spec, get human approval, then implement. It adds context, not a runtime or generator. https://tessl.io/registry/tessl-labs/spec-driven-development

## 5. How far toward production

| Area | Finding | Source |
|---|---|---|
| Code generation | Delegated to the customer's coding agent (Claude Code, Cursor, Codex, Copilot); Tessl supplies context, skills, verifiers | https://tessl.io/ |
| CI / PR | Verifiers and CI gates on PRs; Ticket-to-PR, Code Review, Vulnerability Remediation loops; automations deployed through GitHub Actions | https://docs.tessl.io/ , https://sdtimes.com/?p=61713 |
| Security | Skills scanned and scored before install (Snyk); STRIDE/OWASP-style checks per PR and scheduled repo audits | https://tessl.io/ |
| Governance | Install/publish policies, mandatory org skills, audit logs, SSO (Enterprise; homepage said policy gating and audit logs "rolling out") | https://tessl.io/pricing , https://tessl.io/ |
| Compliance | SOC 2 Type II for Tessl itself; no claims about customer-system compliance, regulated industries or AI regulation found | https://tessl.io/blog/tessl-is-soc-2-type-2-compliant |
| Deployment of the customer's system | None found. No build-to-deploy, environments for the application, or release management | (no source; absence) |
| Runtime | **Tessl owns no application runtime.** No claims about resilience, scalability, state, failover or SLAs for the generated system were found | (absence; checked homepage, pricing, docs overview, launch posts) |
| Operations | "Incident Post Mortem" listed as an example loop; no production observability of the generated application | https://tessl.io/ |
| Architecture review | Not a product feature; architecture guidance can be encoded as a skill. The "harness" (skills, guardrails, architecture guidance, tests, risk-based review) is described in a guest post | https://tessl.io/blog/spec-driven-development-works-when-specs-are-system-use-cases |
| Self-hosting | Enterprise lists single-tenant and self-hosted deployment of the Tessl platform; details not published | https://tessl.io/pricing |

Analyst framing: Tessl is "an enablement and governance layer, not an agent platform", the spec and skill layer agents consume. https://rywalker.com/research/tessl **[secondary]**

## 6. Other spec-driven entrants

- **GitHub Spec Kit** (2025-09, open source, MIT): CLI and slash-command templates, Constitution → Specify → Plan → Tasks → Implement (plus clarify, analyze); works with Copilot, Claude Code, Gemini CLI; GitHub calls it an experiment. https://developer.microsoft.com/blog/spec-driven-development-spec-kit (2025-09-15). Böckeler: spec-first, one branch per spec, verbose markdown. Note: Akka Specify's command set (constitution, specify, plan, tasks, implement, clarify, analyze, checklist) follows the same Spec Kit shape.
- **AWS Kiro**: agentic IDE, Requirements → Design → Tasks with EARS / GIVEN-WHEN-THEN criteria; preview July 2025, GA 2025-11-17 with CLI, property-based testing for spec correctness, team plans via IAM Identity Center. https://kiro.dev/blog/general-availability/ , https://siliconangle.com/?p=721187
- Others named in comparisons: BMAD-METHOD, Agent OS, CodeMySpec. https://codemyspec.com/blog/best-spec-driven-development-tools **[secondary]**

**Tessl's positioning against them**:
- 2025: the only one aiming at spec-anchored and spec-as-source, where the others are spec-first (Böckeler).
- 2026: cross-agent registry and governance layer. Against Spec Kit, Tessl adds a governed registry, security scanning and enterprise controls. Against Kiro, it works across agents rather than bundling one. https://rywalker.com/research/tessl **[secondary]**
- Tessl also absorbed Spec Kit as content: a `tessl-labs/spec-kit` tile was archived 2026-02-04 and superseded by `tessl-labs/intent-integrity-kit`. https://tessl.io/registry/tessl-labs/spec-kit/0.6.4 **[secondary, search snippet]**

## 7. Where it stops

1. **At the pull request.** Tessl's furthest point is a verified, reviewed, security-scanned PR produced by a third-party coding agent (Ticket-to-PR loop plus verifiers and CI gates). Nothing found covers deploying, running, or operating the resulting system.
2. **No runtime.** No execution environment, state management, resilience, scaling, multi-region or failover story for what gets built. The architecture of the generated system is whatever the agent and its skills produce.
3. **Spec-as-source never shipped broadly.** The regeneration Framework stayed in closed beta, JavaScript-only, 1:1 file mapping and non-deterministic, and has since given way to skills and context (Podjarny's own 2026-04 revision). Specs in Tessl are now agent guidance plus test links, not the source of a running system.
4. **Governance is over the agents' context, not over the system.** Policies cover which skills are installed and published, plus audit logs of that. Nothing covers controls on the deployed application, evidence for regulators, runtime guardrails, or AI-regulation compliance.
5. **Regulated-industry and sovereignty claims are thin.** SOC 2 Type II for Tessl itself; self-hosted and EU residency for Tessl's platform on Enterprise request. No sector-specific claims (finance, health, public sector) were found **[absence, unverified]**.
