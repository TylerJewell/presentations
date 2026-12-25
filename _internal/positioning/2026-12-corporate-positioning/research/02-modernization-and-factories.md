# Modernization and software factories: vendor research

Research date: 2026-12-10. Scope: AI-driven modernization and enterprise software factories, as the market stands in December 2026.

Source labels:
- "fetched 2026-12-10" means the page was read on that date through a summarising fetch. Quotes are as the fetch returned them. Headlines should be checked against the live page before external use.
- "prior 2026-11-17" and "prior 2026-12-05" mean the fact comes from earlier research in this folder, with that research date.
- "search summary, unverified" means the fact came from a search result snippet and the source page was not read.
- Vendor statements are vendor claims. Analyst statements are labelled as analyst statements.

## 1. What was read, and what was not

Read directly on 2026-12-10: AWS Transform for mainframe, IBM Z application modernization, GitHub Copilot (main product page), Factory, Cognition (Devin), Kiro, GitHub Spec Kit, Mechanical Orchard, Claude Code, OpenAI Codex, Cursor, Moderne, v0, Kyndryl's August 2026 release, Cognizant's mainframe pages, Google Cloud's mainframe post (2026-08-03), and Cognition's COBOL post (2026-04-08).

Not read, or read only in part:
- Accenture, TCS and Infosys. The Infosys pages returned HTTP 403. Accenture and TCS produced no primary 2026 modernization page in search.
- Lovable. Returned HTTP 403.
- GitHub's app-modernization URL returned HTTP 404. GitHub's main Copilot page makes no modernization claim (fetched 2026-12-10).
- AWS Transform's "Reimagine" and automated-testing blog. The body was truncated, so AWS's parity method is not confirmed.
- Thoughtworks AI/works (January 2026) and CloudFrame Continuum (July 2026), both from search summaries only.

Two domains redirected: Factory (factory.ai to factory.com), Cognition (cognition.ai to cognition.com). Mechanical Orchard and Moderne also redirected. The redirect targets were read.

## 2. Vendor record

Each row gives the corporate or category line, what the vendor says about speed and cost, how it proves the claim, how it treats the obligations that slow a rollout, and where its product stops. "Stops at" names the last point the vendor's own page describes.

| Vendor and product | Headline or hero copy (verbatim) | Speed and cost claims | Proof style | Equivalence and cutover | Governance and policy | Where the product stops | Voice |
|---|---|---|---|---|---|---|---|
| AWS Transform for mainframe (fetched 2026-12-10, aws.amazon.com/transform/mainframe/) | H1: "AWS Transform for mainframe". Subhead: "An agentic AI service that rebuilds and rearchitects mainframe applications into AI-ready, cloud-native systems" | "compress[es] multi-year modernization timelines into months." "months, not years." No cost or line-count figure | One named customer, ADP, in a video. Partner logos (TCS, IBM, Deloitte, Infosys and others) | Not stated on the page. The automated-testing blog was not readable | "audit-ready evidence for regulated workloads" | Generated services "deploy to AWS as code once their requirements pass." No operation after deployment is described | Mixed: outcome copy for the CIO, "agentic" and "AI-ready" for the market |
| Kiro, AWS (fetched 2026-12-10, kiro.dev) | H1: "Ship quality software". "Kiro agents plan, build, review, and verify real engineering work on your local machine, or in the cloud." | Sample page-load and test figures from the demo, labelled as illustrative. Customer quote from Siemens: a project "was completed in 2 weeks by a single architect," which the page says "traditionally required 3-4 months" | Named customers: Iress ("35% uplift in productivity"), Siemens, SmugMug, Appian | Property-based tests, which the vendor says are "not verification or proof" (kiro.dev/blog/general-availability, dated 2025-11-17) | Admin controls through AWS IAM Identity Center; checkpoints roll back agent changes | Pull requests and CI. "Your pipeline, your gates." Operations are signals to the agent ("Errors, metrics, and alerts via MCP") | Developer |
| IBM watsonx Code Assistant for Z, Bob (fetched 2026-12-10) | H1: "IBM Z application modernization". "Gain enterprise-wide application visibility, uncover dependencies and guide complex changes with greater control" | None | None named, no metrics | Validation of changes is claimed; no parity method is named | "plan, execute, validate, and govern modernization through structured workflows" | Refactoring and validation. Deployment of the modernized application is not covered | Enterprise IT |
| Google Cloud, mainframe modernization (post dated 2026-08-03) | "Real-world mainframe modernization with AI: A safe, scalable path from mainframe to cloud" | None. A financial-services customer appears only as "Imagine a customer" | None | The clearest parity claim in the set. Dual Run "runs production workloads on both the mainframe and the new environment, compares outputs" and continues "until you achieve complete logic and data equivalence." Cutover is described as "zero operational disruption before you retire the legacy applications" | "optional human-in-the-loop governance at every step" | Stops at retirement of the legacy application. Operation after cutover is not described | CIO risk language ("a high-stakes dilemma") |
| Mechanical Orchard (fetched 2026-12-10, mechanical-orchard.com) | H1: "Mainframe modernization, done right. Got code?" Hero: "Imogen builds verification into code generation, so what comes out is safe and ready for production." | An 18-month scope "delivered in approximately four months" (quote from an unnamed Fortune 500 retailer). Pricing "on the outcome" (linked insight) | Anonymous quotes. SulAmérica named through a Google Cloud Next talk | "automate testing and verify there is no difference in outputs" (quote from an unnamed Fortune 20 automotive company) | Not stated | Verified generated code. What follows go-live is not stated | Systems integrators and CIOs |
| Moderne (fetched 2026-12-10, moderne.ai) | H1: "Moderne: a deterministic layer between your agents and your code" | None | About 26 named logos, mostly banks and insurers (Morgan Stanley, Capital One, Bank of America, Allstate and others). Logos only, no outcomes | Compilation and test results from each repository feed back into the recipe, so the change improves across the set | Not a claim on the page | The merged change. The page says nothing after merge | Platform and engineering leads |
| Cognition, Devin (cognition.com, fetched 2026-12-10; COBOL post dated 2026-04-08) | H1: "Cognition operates Devin, the first autonomous software engineer." Hero: "Devin plans, writes, tests, and ships production code on its own." | "completed three months ahead of the government deadline." Itaú: "5 – 6x faster without needing to scale headcount." "an estimated 73% reduction in migration costs" | Logos: Mercedes-Benz, Goldman Sachs, GE Aerospace, Itaú, Nubank. A service-level agreement is linked | COBOL post: batch jobs are tested against the known COBOL outputs. "autonomous transactional migrations remain beyond what agents can reliably do." Dual-write and traffic shifting are "still maturing" | Enterprise terms and an SLA are linked. No governance feature is described on the page | Shipping of code. Operation of the migrated system is not described | Mixed: a CEO-level headline with developer-level proof |
| Factory (factory.com, fetched 2026-12-10) | H1: "Build Your Software Factory". Hero: "Factory is an agent-native software development platform for planning, building, reviewing, ... shipping production software." | None | None. No customers or figures | Not covered | "human approval checkpoints, analytics, and enterprise deployment controls" | Reviews pull requests, generates tests, investigates incidents, maintains documentation, ships through CI. Closest of the developer tools to operating software, with no claim about the runtime | Developer. Target buyer not stated |
| GitHub Spec Kit (fetched 2026-12-10, github.com/github/spec-kit) | Description: "Toolkit to help you get started with SDD or any other process!" | None | 154.9k stars shown. No release date shown | Not covered | Not covered | Specification, plan, task list and implementation, ending in a convergence check. No deployment or operation | Open-source developer |
| Tessl (prior 2026-11-17; tessl.io homepage read 2026-11-17) | "Build your software factory, one skill at a time" | Self-reported: 80% of a week's pull requests needed no human hand-edit, and cost per PR fell from $75 to $13. Marked unverified in the prior note | None named | Not covered | Which skills agents may use | A checked pull request. Tessl owns no runtime (prior 2026-11-17, sources/tessl.md) | Developer |
| Claude Code, Anthropic (claude.com/product/claude-code, fetched 2026-12-10) | H1: "Claude Code". Hero: "Hand Claude a bug fix, test, or multi-day migration." | None in the hero. Team plan priced at $20 per seat per month | Stripe: "deploys Claude Code to 1,370 engineers with zero-configuration enterprise rollout." Palo Alto Networks named. Ramp: "saves 1-2 days of routine ... work per model" | Not covered | Enterprise tier: "role-based access, spend limits, and custom data controls," plus "usage and ROI analytics." Permission modes, allow and deny rules, hooks. Claude Ship (beta) "can apply your team's approval policy" | Pull requests. Deployment is not claimed | Developer, with enterprise procurement terms |
| OpenAI Codex (openai.com/codex, fetched 2026-12-10) | H1: "Build anything with Codex". Hero: "Move faster, go further, and bring your biggest ideas to life." | Harvey: "cutting early iteration time by 30–50%." Sierra: "we ship in a weekend what previously took a quarter." | Named engineering leads at six companies (Harvey, Sierra, Ramp, Duolingo, Cisco Meraki, Wonderful); five with quotes, Wonderful without a metric | Refactor and backward-compatibility work only. No migration offer | "admin controls" in the Business plan. No compliance claim on the page | Cloud tasks that "keep going when you close your laptop." Deployment is not mentioned | Developer, with customer quotes |
| Cursor (cursor.com/enterprise, fetched 2026-12-10) | H1: "Develop enduring software at scale". Hero: "The choice for ambitious engineering teams." | "100M+ lines of enterprise code written per day" (volume, not reduction). Nokia: "50M+ lines of code in two weeks" (analysis) | "Trusted by 64% of Fortune 500 companies." 93% "pick Cursor in head-to-head evaluations." Named executives from Salesforce, PayPal, Stripe, NVIDIA and others | Not covered | Admin control of model access and MCP; SOC 2 Type 2; ISO 27001 and ISO 42001; AIUC-1; SAML SSO and SCIM. The page states "doesn't offer on-premises deployment today" | Pull requests, with Bugbot and a policy check before merge | Developer and engineering leadership |
| Replit (prior 2026-11-17) | Agent 4 (2026-03): "production-ready apps 10X faster." Missions (2026-11-17): "Agent swarms plan, build, test, and iterate toward the results you want, within the budget and boundaries you set." | 10X (vendor claim) | Customer examples in the prior note | Not covered | Workspace roles, spend limits, approval before production publish | Hosted apps. No uptime SLA, RTO or RPO is published. BYOC is in preview and the control plane stays with Replit | Creators and founders |
| v0, Vercel (v0.app, fetched 2026-12-10) | "v0 is an AI agent that helps anyone create real code and full-stack apps and agents." | None | None named | Not covered | Team controls described in one line. No governance detail | "Deploy to production immediately, or open a pull request for review." Hosting on Vercel infrastructure. No operation described | Product designers and developers |
| Kyndryl (press release dated 2026-08-06, kyndryl.com/gb, fetched 2026-12-10) | H1: "Kyndryl introduces new agentic modernization services-as-software scaled through Kyndryl Bridge" | "radically compressed timelines" with no figure. A reinsurer's data-center exit timelines "to be reduced by 50%." "significantly lower cost" with no figure | Anonymous: a car rental company, a reinsurer, a financial-services organization | Not stated | "providing human oversight, governance and accountability." "controls for cost visibility" | Continuous modernization is named. No post-go-live scope is stated | CIO and infrastructure buyers |
| Cognizant (cognizant.com, fetched 2026-12-10) | H1: "AI-first mainframe modernization" | "30%–50%" OpEx savings from MFaaS. "3–5x" ROI over 3 years. "60%" increase in program velocity. "up to 70%" faster with accelerators | 500+ engagements. Case studies anonymous by industry | Side-by-side outcome comparison with parity metrics. Dual run with go or no-go gates (Cognizant insights post dated 2026-04-27) | "built-in governance, end-to-end traceability" and an ISO-certified responsible AI framework | Operates the environment after go-live: "The benefits of modernization should continue long after migration is complete." The only competitor page in this set that describes running the result | CIO and executive, with ROI figures |
| Infosys (search and prior 2026-12-05) | "Leverage AI agents to reverse-engineer existing estates, understand their intent and progressively modernize them without disruption" (press release, Feb 2026, second-hand) | Not read | Not read | Not read | Not read | Not read | Services, CIO |

Not read in full:
- Accenture: an Everest Group-linked document on modernizing mainframes on AWS (search summary, unverified).
- TCS: no 2026 modernization platform found.
- Thoughtworks AI/works (January 2026, search summary, unverified): combines legacy analysis, specification generation, and agent-led code generation and testing. Broader availability was pending.
- CloudFrame Continuum (July 2026, search summary, unverified): its headline says "runtime verification and functional equivalence guarantee." The word "guarantee" is the vendor's.
- IBM Z Atlas (search summary, unverified): described as a product that "aims to simplify mainframe modernization using AI skills and agents."

## 3. Kyndryl, Google and AWS together (November 2026)

Kyndryl and AWS announced an integrated offering on 2026-11-05 that pairs Kyndryl's Agentic Modernization services with AWS Transform (search summary, unverified, source not read).

## 4. Analyst statements

Labelled as analyst opinion. None of these was read in its primary source on this pass.
- Gartner, 2025-06-25: "Over 40% of Agentic AI Projects Will Be Canceled by End of 2027." The title was confirmed in prior 2026-12-05 research.
- Gartner, 2026 (search summary, unverified): "Modern AI tools remain unproven for automated end-to-end code conversion." A research note titled "IBM Mainframe Modernization: AI Claims vs. Reality" was cited in the same summary.
- Gartner, 2026-10-19 (prior 2026-12-05, second-hand): "only 13% of CIOs say their enterprise has realized significant or transformational value from AI."
- Cognition's own figures, which are vendor claims: 47% of organizations "cannot fill their COBOL roles," and "68% of COBOL modernization efforts fail" (cognition.com COBOL post, fetched 2026-12-10).

## 5. Synthesis

### What the market promises today

Speed is stated in months. AWS says "months, not years." Cognition says "over the past eight months" and "three months ahead of the government deadline." Mechanical Orchard quotes 18 months becoming about four. Kiro's one published project took two weeks against a traditional 3 to 4 months. Codex quotes "a weekend" against a quarter. Cognizant reports a 60% gain in velocity.

Days appear only in the Kiro and Codex quotes, and each is a single customer. No vendor page in this set claims a system rebuilt in under a week as a standing offer. That makes the Akka deck's "under a week" the most specific whole-system speed claim in the set, so its proof has to sit beside it.

Cost is stated as percentages. Cognition gives "an estimated 73% reduction in migration costs." Cognizant gives "30%–50%" OpEx savings and "3–5x" ROI. Kyndryl gives "significantly lower cost" with no figure. No vendor page in this set states a dollar cost to rebuild a system. Tessl's cost per PR is the nearest dollar figure, and it is unverified.

Lines of code are not used as a reduction measure. Cursor's and Nokia's figures measure volume written or analyzed. The 210,000-to-9,000 line figure in the Akka deck has no counterpart in this set.

Equivalence is stated by few vendors. Google Dual Run states it most explicitly. Mechanical Orchard, Cognizant and CloudFrame (unverified) state it in part. Cognition describes it only for batch jobs. AWS's page does not state it.

Governance of the build is stated by most vendors (Claude Code, Kiro, Factory, Cursor, Kyndryl, Cognizant, Google). Governance of the running system is stated by none of the vendors that build code. Cognizant governs and operates after go-live, through services staff.

### Where every promise stops

- At a pull request: Claude Code, Kiro, Codex, Cursor, Spec Kit, Tessl, Moderne (after merge, nothing), Factory (with CI and incident triage added).
- At generated code that was verified: Mechanical Orchard, IBM, AWS's page as read.
- At a hosted app: Replit, v0, Lovable (403, prior 2026-11-17 for its publish approval).
- At retirement of the legacy system: Google Dual Run.
- At go-live, with operations by services staff: Cognizant. Kyndryl says "continuous" without a scope.

No vendor page in this set describes the parity obligation, the cutover, the operation and the governance of one system, with a dollar figure, from one product. Cognizant comes closest, but it does so with 10,000 specialists and a services contract.

### White space

Claims no vendor on these pages makes as a product property:
- A system is rebuilt, shown equivalent to the old system, cut over with a plan, and then run and governed by the same platform that built it.
- A rebuild has a dollar cost stated next to the speed claim.
- The obligations that slow rollout are named in the same terms the customer's risk teams use.

Akka's deck occupies that space. Two parts of the deck have no counterpart in this set: the cost per rebuild in dollars, and the runtime that carries the system after it ships.

### Crowded claims (avoid as the lead)

- "Software factory." Two vendors use it as their headline: Factory ("Build Your Software Factory") and Tessl ("Build your software factory, one skill at a time"). The term does not belong to Akka. Akka's usage is per idea or per existing system, which is narrower than either vendor's.
- "Modernize in months, not years." AWS, Cognition, Cognizant and Kyndryl all use this form.
- "Human oversight" and "human approval." Kyndryl, Cognizant, Google, Claude Code and Factory all state it.
- "Governance" as a bare claim. Every vendor page with an enterprise section states it.
- "Ships production code." Cognition and Factory both state it.
- AI writes code faster, with a multiple. Replit (10X), Cognizant (60%), Codex (a quarter to a weekend).

### Words the market has worn out

- "Agentic." Used in the AWS, Kyndryl, Moderne and Cognition headlines, and in Replit's and Factory's copy.
- "Autonomous." Cognition's headline is "the first autonomous software engineer." Cognizant describes "autonomous operations."
- "10X," "game-changer," "exponential collaborator."
- "AI-ready," "AI-first," "production-ready."
- "Safe" and "done right."
- "Self-improving loop" (Moderne).

Plain words that stand out on these pages: "equivalence," "parity," "cutover," "dual run" (Google's own term), "rollback" (Kiro's checkpoints), "operate," "in production," and "the old system." Google's "until you achieve complete logic and data equivalence" is the most precise sentence in the set.

### Patterns for product pages about a software factory or modernization

1. State the end state the customer reaches: a system in production, with parity shown against the old one. Only Google and Mechanical Orchard name the proof step on their pages.
2. Put one dollar figure beside the speed claim, with its basis. No vendor page in this set does this.
3. Name the obligations as nouns the buyer's risk team already uses: equivalence, cutover, operation, governance, where it runs. Google's "Dual Run" and Kiro's "checkpoints" show that a named mechanism is easier to remember than a benefit.
4. Name the role that approves each gate. Kiro, Claude Code and Factory say "approval" and none names who approves.
5. Mark where the product stops. Each vendor here has a stopping point, and buyers compare on it. A stated boundary is a fact a reader can check.
6. Keep the word "agent" out of headlines. The market uses it on almost every page, so it identifies nothing.
7. Developer pages in this set show commands and pull-request screens. Akka's product pages carry no code by house rule, so they should use screens or diagrams of the factory's stages and gates.

## 6. Unverified items

- Kyndryl and AWS integration (2026-11-05): search summary only.
- Cognition's Windsurf-to-Devin Desktop rename (2026-06-02) and the Cascade end-of-life date: secondary sources only. Cognition's own FAQ was not read.
- Cognition's multi-year AWS agreement and Cognizant rollout: one aggregator, unverified.
- Gartner's 2026 statement on end-to-end code conversion: search summary, primary note not read.
- Tessl's 80% and $75-to-$13 figures: vendor self-report, marked unverified in prior 2026-11-17 research.
- Replit's Agent 4 "10X" and Missions claims: vendor claims, prior 2026-11-17 research.
- AWS's testing and parity method for Transform: not confirmed, blog body truncated.
- Accenture, TCS, Thoughtworks AI/works, CloudFrame Continuum, IBM Z Atlas: search summaries only.

Sources read on 2026-12-10:
- https://aws.amazon.com/transform/mainframe/
- https://www.ibm.com/products/watsonx-code-assistant-z (redirect; IBM Z application modernization page)
- https://github.com/features/copilot/app-modernization (404) and https://github.com/features/copilot
- https://factory.com/
- https://cognition.com/ and https://cognition.com/blog/how-devin-is-modernizing-cobol-at-fortune-500-companies (post dated 2026-04-08)
- https://kiro.dev and https://kiro.dev/blog/general-availability/ (dated 2025-11-17)
- https://github.com/github/spec-kit
- https://mechanical-orchard.com/
- https://claude.com/product/claude-code
- https://openai.com/codex/
- https://cursor.com/enterprise
- https://moderne.ai/
- https://v0.app/
- https://www.kyndryl.com/gb/en/about-us/news/2026/08/new-agentic-modernization-services-as-software (dated 2026-08-06)
- https://cloud.google.com/blog/products/infrastructure-modernization/mainframe-migration-and-modernization-with-ai (dated 2026-08-03)
- https://www.cognizant.com/us/en/services/cloud-solutions/mainframe-modernization
- https://www.cognizant.com/us/en/insights/insights-blog/ai-economics-mainframe-modernization (dated 2026-04-27)

Prior research, read 2026-11-17 and 2026-12-05 (in this repository):
- `_internal/positioning/2026-11-platform-narrative/sources/tessl.md`
- `_internal/positioning/2026-11-platform-narrative/sources/replit.md`
- `_internal/positioning/2026-11-platform-narrative/sources/aws.md`
- `_internal/positioning/2026-11-platform-narrative/market-where-others-stop.md`
- `_internal/positioning/2026-12-what-akka-enables/research-market-positioning.md`
