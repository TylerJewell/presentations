# AWS's AI software-delivery stack, November 2026

Research date: 2026-11-17. Every claim carries a date and a source. Claims marked **[unverified]** come only
from secondary sources, or could not be confirmed on an AWS or Kiro page. Vendor metrics are AWS's own
figures and have not been independently audited.

## 1. The stack at a glance

| Layer | Product | Status (Nov 2026) | Furthest point toward production |
|---|---|---|---|
| Specify and build | Kiro IDE, CLI, Web, Crew | GA 2025-11-17; Web GA 2026-09-03 | Code, tests, pull or merge requests. Deployment only if the developer adds a Kiro power (SAM, CDK) and runs it |
| Autonomous coding | Kiro autonomous agent ("frontier agent") | Preview 2025-12-02; GA status not found | Pull requests across repos |
| Modernize | AWS Transform (mainframe, Windows/.NET, VMware, custom, continuous) | Core GA 2025-05-15; custom GA 2025-12-01; continuous preview 2026-06-15 | Mainframe reimagine: generated microservices deployed to AWS via IaC and tested. Others: transformed code, migration plans, migrated servers |
| Secure | AWS Security Agent | Pen testing GA 2026-03-31 | Findings, design and code review, validated exploits |
| Operate | AWS DevOps Agent | GA 2026-03-31 | Incident triage and root cause, mitigation recommendations |
| Run agents | Amazon Bedrock AgentCore | GA 2025-10-13 | Hosts agents (not general services) on AWS-managed microVMs or EC2 |
| Legacy assistant | Amazon Q Developer (IDE) | End of support 2027-04-30 | Replaced by Kiro and Transform |
| Method | AI-Driven Development Life Cycle (AI-DLC) | Published 2025-07; workflows open-sourced 2025-11 | Methodology, not a product |

## 2. Kiro

### What it is and when it shipped
- Preview launched July 2025; "more than 100,000 developers tried Kiro IDE in the first 5 days" (Kiro, "One year of Kiro", 2026-07-14). https://kiro.dev/fr/blog/one-year/
- General availability 2025-11-17, adding property-based testing, checkpointing, the Kiro CLI and team plans
  through AWS IAM Identity Center. https://kiro.dev/blog/general-availability/ ;
  https://siliconangle.com/2025/11/17/aws-launches-kiro-general-availability-team-features-cli-support/
- Kiro Web and cloud sessions GA 2026-09-03; Web had been in preview from May 2026; cloud sessions run in
  US East (N. Virginia). https://kiro.dev/blog/agentic-engineering-in-the-cloud/
- Kiro Crew, an open-source agent workspace built on the Kiro CLI (internally "MeshClaw"), launched
  2026-08-04 with parallel tasks, memory, scheduled jobs, an OS-level sandbox and an audit log; "over 39,000
  Amazon builders adopted it in less than 6 months." https://kiro.dev/blog/introducing-kiro-crew/
- Other 2026 releases from the Kiro blog index (titles and dates only; not individually read): Kiro workflows
  (2026-09-30), memory in IDE and CLI (2026-10-20), local sandboxing (2026-10-14), Kiro CLI V3 default
  (2026-10-09), ISO/IEC 27001:2022 coverage (2026-09-08), "Keeping a software factory stable at 1,000 PRs a
  week" (2026-10-26), "Spec it safe: … security requirements" (2026-10-30), "Kiro proves properties of its
  own harness in Lean" (2026-11-02), "Approve for me" (2026-11-10), Kiro for Android (2026-11-12).
  https://kiro.dev/blog/

### Spec-driven workflow
- Each spec produces three files: `requirements.md` (user stories and acceptance criteria; `bugfix.md` for
  bugs), `design.md` (architecture, sequence diagrams, testing and error-handling approach), and `tasks.md`
  (trackable implementation tasks). Variants: Requirements-First, Design-First, and Quick Spec, which
  generates all three files without approval gates. https://kiro.dev/docs/specs/ (accessed 2026-11-17)
- Running all tasks builds a dependency graph: "Waves execute sequentially; tasks within a wave execute
  concurrently." https://kiro.dev/docs/specs/
- Requirements are written in EARS format (example in the GA post: "THE System SHALL allow authenticated
  users to view active car listings"). https://kiro.dev/blog/general-availability/
- Property-based testing extracts properties from the spec and generates many test cases; Kiro states:
  "While PBTs are not verification or proof, they provide evidence for correctness." (2025-11-17)
  https://kiro.dev/blog/general-availability/
- Steering files and MCP settings are shared between IDE and CLI. https://kiro.dev/blog/general-availability/
- Hooks (agent actions triggered by file events) are a documented Kiro feature, but this research did not
  fetch the hooks page. **[unverified detail]**
- Powers: packaged MCP servers, steering and hooks; launched with about a dozen partners (Figma, Postman,
  Stripe, Supabase, Netlify); "over 100 curated Powers" and "over 15,000" community-created (2026-07-14).
  https://kiro.dev/fr/blog/one-year/

### What it generates, and whether it deploys
- Output is code, tests and specs; in the cloud, the agent "carries the implementation through to the pull
  requests and merge requests" across GitHub and GitLab. The Kiro Web GA post describes no deployment step
  (2026-09-03). https://kiro.dev/blog/agentic-engineering-in-the-cloud/
- Kiro Crew can "watch a PR or deployment until its state changes" but the launch post does not say Crew
  merges or deploys itself (2026-08-04). https://kiro.dev/blog/introducing-kiro-crew/
- Deployment is available through optional AWS-specific powers. The AWS SAM power (2026-03-13) covers
  "initializing SAM projects, building and deploying applications to AWS, and locally testing Lambda
  functions." https://aws.amazon.com/about-aws/whats-new/2026/03/aws-sam-kiro-power . A "Build AWS
  infrastructure with CDK and CloudFormation" power exists (community write-up, not read on an AWS page).
  **[unverified]** https://dev.classmethod.jp/articles/kiro-ide-aws-infrastructure-cdk-cloudformation-power/
- Conclusion: Kiro's own product stops at code and pull requests. Deployment is something the developer
  asks for through a power, targeting AWS services (Lambda, CloudFormation), with no runtime of Kiro's own.

### Pricing (kiro.dev/pricing, accessed 2026-11-17)
- Free $0 / 50 credits; Pro $20 / 1,000; Pro+ $40 / 2,000; Pro Max $100 / 5,000; Power $200 / 10,000 per
  user per month. Teams: $20 per seat with 500 pooled credits per seat. Overage $0.04 per credit.
- Enterprise plans are billed through AWS. GovCloud pricing is "approximately 20% higher than commercial
  pricing"; no Free tier in Enterprise or GovCloud. https://kiro.dev/pricing/

### Regulated environments
- GovCloud (US-East, US-West) availability 2026-02-18, IDE and CLI only; enterprise billing and IAM Identity
  Center required; private endpoints over VPN or Direct Connect; inference stays in GovCloud.
  https://kiro.dev/blog/introducing-govcloud/
- FedRAMP High and DoD CC SRG IL-4/5 authorization in GovCloud (US), announced 2026-06-25. AWS notes that
  model availability in Kiro GovCloud does not by itself imply FedRAMP or IL4/5 authorization of the model.
  https://aws.amazon.com/about-aws/whats-new/2026/06/kiro-fedramp-high-dod-il-4-5-govcloud-us/ ;
  https://docs.aws.amazon.com/govcloud-us/latest/UserGuide/govcloud-kiro.md
- HIPAA eligibility since May 2026; Kiro Web not included in GovCloud (heise, 2026-05-29). **[secondary]**
  https://heise.de/-11312120
- ISO/IEC 27001:2022 coverage (Kiro blog title, 2026-09-08; post not read). https://kiro.dev/blog/
- AWS European Sovereign Cloud: no source found showing Kiro available there. **[not found]**

### Kiro autonomous agent ("frontier agent")
- Announced 2025-12-02 at re:Invent as one of three frontier agents: "your virtual developer that maintains
  context and learns over time"; frontier agents "work for hours or days without constant intervention."
  https://press.aboutamazon.com/2025/12/aws-unveils-frontier-agents-a-new-class-of-ai-agents-that-work-as-an-extension-of-your-software-development-team
- Launched as preview for individuals, one agent per developer, with a private beta; works across repos,
  GitHub and Jira; team version announced as planned (2025-12-02).
  https://www.constellationr.com/insights/news/aws-kiro-launches-autonomous-agents-individual-developers
- GA status for the autonomous agent was not found; its capabilities appear to have been folded into Kiro
  Web cloud sessions and "autonomous mode in Kiro Web" (blog title 2026-09-14). **[unverified]**

## 3. AWS Transform

### Capabilities and outputs
- AWS Transform GA 2025-05-15 (mainframe, .NET, VMware).
  https://aws.amazon.com/about-aws/whats-new/2025/05/aws-transform-mainframe-generally-available
- **Mainframe, reimagine** (2025-12-01): reverse engineering extracts business rules from COBOL and JCL,
  data lineage and a data dictionary; forward engineering generates "a microservice specification,
  modernized source code, infrastructure as code (IaC), and a modernized database"; automated testing
  generates test plans, JCL data-collection scripts and test automation; the final phase deploys "the
  generated microservices to AWS using IaC" and tests them, under "human in the loop validation." No
  production cutover is described.
  https://aws.amazon.com/blogs/aws/aws-transform-for-mainframe-introduces-reimagine-capabilities-and-automated-testing-functionality
- **Mainframe, traceable reimagine workflow** (2026-06-16): links portfolio assessment through business rule
  extraction and requirements generation to code generation, with traceability to source.
  https://aws.amazon.com/about-aws/whats-new/2026/06/aws-transform-mainframe-traceable-reimagine-workflow/
  The Transform product page says reimagine passes requirements "to Kiro and other IDEs through MCP."
  https://aws.amazon.com/transform/ (accessed 2026-11-17)
- **Windows / .NET full-stack** (announced 2026-03-31): .NET Framework apps, legacy UI, SQL Server and
  deployment processes; "up to 5x faster" and "up to 70% lower operating costs" by leaving Windows licences.
  https://aws.amazon.com/transform/
- **VMware**: discovery, wave planning, network conversion, migration to EC2; CSL "10x" faster wave planning.
  https://aws.amazon.com/transform/
- **Custom** (GA 2025-12-01): version upgrades, runtime migrations, framework transitions, language
  translations (Java, Python, Node.js, Lambda, AWS SDK), plus natural-language custom transformations,
  triggered by "a simple one-line CLI command"; "reducing execution time by over 80% in many cases."
  https://aws.amazon.com/about-aws/whats-new/2025/12/transform-custom-organization-wide-modernization
- **Continuous modernization** (preview, 2026-06-15): "autonomously detects, prioritizes, and remediates tech
  debt across enterprise software portfolios," with "automatic remediation with human oversight"; US East
  and Frankfurt. https://aws.amazon.com/about-aws/whats-new/2026/06/aws-transform-continuous-modernization/
- **AI model migration** to Amazon Bedrock from OpenAI, Gemini and Anthropic APIs (plan, mappings, SDK guide).
  https://aws.amazon.com/transform/
- Access from Kiro, Claude, Cursor and Codex through a Kiro power, agent plugins and an MCP server.
  https://aws.amazon.com/transform/

### Pricing (aws.amazon.com/transform/pricing, accessed 2026-11-17)
- Assessment, Windows, mainframe and VMware agents: free. Custom agent: $0.035 per agent minute; managed
  .NET includes 50,000 free agent minutes per month. Continuous modernization billed as custom agent
  minutes plus Security Agent. https://aws.amazon.com/transform/pricing/
- AWS Mainframe Modernization runtime charge of $0.31 per CPU core-hour cited by a third party.
  **[unverified]** https://www.qovery.com/blog/aws-transform-what-it-does-and-what-it-costs

### How far toward production
Transform is the only part of the stack that describes deploying generated systems: mainframe reimagine
deploys microservices to AWS via IaC and tests them. All targets are AWS (EC2, Lambda, Linux on AWS,
Bedrock, AWS Mainframe Modernization). Cutover, operations and resilience of the result are left to the
customer and partners.

## 4. Amazon Q Developer and its successors
- Announced 2026-04-30: Q Developer IDE plugins and paid subscriptions reach end of support 2027-04-30; new
  sign-ups end 2026-05-15; IDE code transformation (Java upgrade, .NET porting) ends 2027-04-30. Kiro replaces
  the IDE experience; Transform custom replaces Java transformation; Transform full-stack Windows replaces
  .NET porting. Q in the AWS console, docs site, mobile app and Slack/Teams continues.
  https://aws.amazon.com/blogs/devops/amazon-q-developer-end-of-support-announcement/

## 5. The other frontier agents
- **AWS Security Agent**: announced 2025-12-02 as "your virtual security engineer" for design review, code
  review and penetration testing. On-demand penetration testing GA 2026-03-31 in six regions; multicloud and
  on-prem targets; validates findings by attempting exploitation.
  https://aws.amazon.com/about-aws/whats-new/2026/03/aws-security-agent-ondemand-penetration ;
  https://aws.amazon.com/blogs/security/aws-security-agent-on-demand-penetration-testing-now-generally-available
  Price of $50 per task-hour **[unverified]**.
- **AWS DevOps Agent**: GA 2026-03-31; "always-available operations teammate that resolves and proactively
  prevents incidents"; AWS, Azure and on-prem; claims "reducing mean time to resolution (MTTR) from hours to
  minutes" with no supporting data; pay per second; credits through AWS Support plans.
  https://aws.amazon.com/about-aws/whats-new/2026/03/aws-devops-agent-generally-available

## 6. Amazon Bedrock AgentCore (runtime for agents)

AgentCore hosts AI agents. It is not a general application runtime for the business system a spec
describes.

- GA 2025-10-13 in nine regions; components Runtime, Memory, Gateway, Identity, Observability (plus Browser
  and Code Interpreter tools); "industry-leading eight-hour execution windows and complete session
  isolation"; VPC and PrivateLink for all services; any framework (CrewAI, LangGraph, LlamaIndex, Google
  ADK, OpenAI Agents SDK, Strands) and any model.
  https://aws.amazon.com/about-aws/whats-new/2025/10/amazon-bedrock-agentcore-available
- **Isolation**: each session gets "its own dedicated microVM with isolated compute, memory, and filesystem";
  on completion "the entire microVM is terminated and memory is sanitized." AgentCore "does not enforce
  session-to-user mappings"; the customer's backend must. https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/runtime-sessions.html
- **Durability**: compute is ephemeral by default; "Any data stored in memory or written to disk persists
  only for the compute lifecycle." Sessions stop after 15 minutes idle or 8 hours (microVM); up to 14 days on
  EC2-backed Instances. Managed session storage (preview, March 2026) keeps up to 1 GB of filesystem per
  session, reset after 14 days idle. Long-term state goes in AgentCore Memory. There is no durable-execution
  guarantee (replay, exactly-once, event journal) for agent logic; recovery is a new microVM with the
  persisted filesystem. Same source; https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/release-notes.html
- **Scaling**: serverless microVMs; 2026-06 quotas raised to 5,000 active sessions in us-east-1 and us-west-2;
  Runtime V2 (Nov 2026) snapshot starts, committed baseline 0.25–2 vCPU with burst to 4x, 250 connections
  per session. https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/release-notes.html
- **Identity**: AgentCore Identity with token vault, OAuth and IAM; agents act on behalf of users or
  themselves; per-session IAM context keys (Oct 2026); Consent Portal (Sep 2026). Same sources.
- **Policy and evaluation**: Policy (natural language to Cedar, enforced at Gateway on tool calls) and
  Evaluations (13 built-in evaluators) previewed 2025-12-02, GA March 2026.
  https://aws.amazon.com/about-aws/whats-new/2025/12/amazon-bedrock-agentcore-policy-evaluations-preview ;
  release notes above.
- **Observability**: CloudWatch-based, OpenTelemetry-compatible, exports to Datadog, LangSmith, Langfuse.
  https://aws.amazon.com/about-aws/whats-new/2025/10/amazon-bedrock-agentcore-available
- **Managed harness** GA 2026-06-17: define model, tools and instructions in configuration; "a
  production-grade agent runs in minutes in its own isolated environment"; export to Strands code.
  https://aws.amazon.com/about-aws/whats-new/2026/06/amazon-bedrock-agentcore-harness-generally-available
- **Runtime Instances** (Aug 2026): agents on EC2 in the customer's own account, sessions up to 14 days, GPUs,
  Savings Plans; six more regions in Nov 2026 "to keep agent instances, volumes, and session data in the
  Region your data residency requirements call for." https://docs.aws.amazon.com/bedrock-agentcore/latest/devguide/release-notes.html
- **Regulated**: AgentCore GA in GovCloud (US-West) May 2026; Memory, Policy, harness added Aug 2026
  (release notes). AWS GovCloud newsletter states AgentCore Runtime holds "FedRAMP Class D (formerly High)"
  authorization. https://aws.amazon.com/govcloud-us/newsletter/newsletter-issue-07/ (fetched via search
  snippet; **[partly unverified]**).
- **European Sovereign Cloud**: launched GA 2026-01-15 with Bedrock and SageMaker from day one.
  https://aws.amazon.com/blogs/aws/opening-the-aws-european-sovereign-cloud . No source found confirming
  AgentCore, Kiro or Transform there **[not found]**; heise (2026-05-29) lists planned Bedrock model
  additions and does not mention AgentCore. https://heise.de/-11312120

## 7. From spec to production: is there a governed path?

There is no single AWS product that takes an idea to a deployed, governed, resilient system. The pieces are:

1. Kiro: spec (requirements, design, tasks), code, property-based tests, pull requests.
2. Optional powers (SAM, CDK/CloudFormation): the developer's agent deploys to AWS services.
3. CI/CD is the customer's (GitHub, GitLab, CodePipeline); Kiro Crew can watch a deployment.
4. Security Agent reviews designs and code and pen-tests the running app.
5. DevOps Agent triages incidents after deployment.
6. AgentCore hosts only the agent components.

Claims AWS does and does not make for generated systems:
- **Architecture review**: Kiro's `design.md` is an AI-written design for human approval; Security Agent
  offers design-document security review. No claim of an architecture conformance gate on generated code was
  found. AI-DLC prescribes that "humans verify and approve before execution proceeds."
  https://aws.amazon.com/blogs/devops/ai-driven-development-life-cycle
- **Compliance**: authorizations attach to the tools (Kiro FedRAMP High and IL-4/5 in GovCloud; AgentCore
  Runtime FedRAMP in GovCloud), not to the systems they generate. The customer's system inherits only what
  the AWS services it runs on hold.
- **Resilience and scalability**: no claim found that Kiro- or Transform-generated systems are resilient or
  scalable by construction. Resilience comes from whichever AWS services the generated IaC chooses (Lambda,
  DynamoDB, EC2 auto scaling), and the AWS Well-Architected framework, which a CDK power can reference.
  **[the CDK power's Well-Architected claim is secondary]**

## 8. How AWS talks about AI and developer productivity

AWS frames productivity as time and money saved on large, repeatable change, plus "frontier agents" as team
members that work "for hours or days."

- Amazon internal (Andy Jassy, Aug 2024, about Q Developer): Java 17 upgrade from about 50 developer-days to
  a few hours; "4,500 developer-years" saved; "$260 million in annualized efficiency gains"; over half of
  production Java systems upgraded in six months; 79% of auto-generated code reviews used without changes.
  https://www.benzinga.com/news/24/08/40537747/amazon-ceo-andy-jassy-says-companys-ai-assistant-has-saved-260m-and-4-5k-developer-years-of-work-its
- AWS Transform one-year milestone (2026-05-15): "4.5+ billion lines of code processed", 1.6+ million hours
  saved, 810 developer-years saved, assessments averaging 35% compute and 45% licensing savings, Windows/.NET
  40% licensing reduction and 4x faster, a 250,000-line mainframe app transformed and tested in six weeks,
  "4 in 5 customers return." https://aws.amazon.com/blogs/migration-and-modernization/aws-transform-one-year-milestone/
- Transform product page (accessed 2026-11-17): "1,674 developer years of work saved", "15B" lines of code
  analyzed; Thomson Reuters 4x, IDEMIA 4x, Bridgestone mainframe in seven months, CSL 10x.
  https://aws.amazon.com/transform/ (The page figures exceed the May figures, consistent with growth since.)
- Transform custom: "reducing execution time by over 80% in many cases"; organizations spend "20-30%" of
  development resources on repeatable cross-codebase tasks (2025-12-01).
  https://aws.amazon.com/about-aws/whats-new/2025/12/transform-custom-organization-wide-modernization
- Kiro (2026-07-14): developer count "doubled quarter over quarter"; Siemens production serverless project
  from an estimated 3–4 months to 2 weeks; 500 Lambda functions updated in half a day instead of two months.
  https://kiro.dev/fr/blog/one-year/
- Kiro internal software factory: "merge 1,000 PRs in a week" (blog titles 2026-09-18 and 2026-10-26; posts
  not read). https://kiro.dev/blog/
- DevOps Agent: MTTR "from hours to minutes" (no data). Frontier agents: no metrics in the launch release.
- AI-DLC (July 2025; workflows open-sourced Nov 2025): an AI-native methodology in three phases (Inception,
  Construction, Operations) with "mob elaboration" and human approval at each step.
  https://aws.amazon.com/blogs/devops/ai-driven-development-life-cycle ;
  https://aws.amazon.com/blogs/devops/open-sourcing-adaptive-workflows-for-ai-driven-development-life-cycle-ai-dlc

## 9. Where the stack stops, and lock-in

- **Kiro**: stops at code and pull requests. It is runtime-agnostic for the code it writes (any language,
  GitHub or GitLab, models from Anthropic, OpenAI and open-weight vendors). Lock-in is in the tool, not the
  output: enterprise sign-in through AWS IAM Identity Center, billing through AWS, and inference in AWS
  (Bedrock in GovCloud). Its deploy powers target AWS only.
- **Transform**: free to use because every target is AWS. Output code is portable in principle (Java,
  Linux .NET), but the generated IaC, the mainframe runtime and the migration targets are AWS.
- **AgentCore**: AWS-only managed service; supports any framework and model, and the harness exports Strands
  code, but there is no self-hosted or on-premises AgentCore. Runtime Instances run on EC2 in the customer's
  own AWS account, which is the closest it comes to "your infrastructure."
- **Security and DevOps agents**: SaaS on AWS, though they can test and investigate Azure and on-prem.
- **Sovereignty**: GovCloud (US) is well covered (Kiro, AgentCore, Bedrock models). The European Sovereign
  Cloud runs Bedrock, but no evidence was found of Kiro, Transform or AgentCore there. No air-gapped or
  customer-operated deployment of any of these tools was found.

## 10. Gap relative to "idea → production-ready, governed, resilient system on a runtime you control"

| Step | AWS coverage | Gap |
|---|---|---|
| Idea to spec | Kiro specs (requirements, design, tasks, EARS) | Strong; comparable |
| Spec to code and tests | Kiro, autonomous agent, property-based tests | Strong |
| Code to deployed system | Optional SAM/CDK powers; customer CI/CD; Transform mainframe deploys to AWS via IaC | No product-owned path; deployment is assembled per project |
| Governed release (exit conditions, sign-off, audit trail of the system) | Human approval of spec phases; Kiro Crew audit log; AgentCore Policy for agent tool calls | No definition-of-done gate on the generated system; governance applies to agents and tools, not the delivered application |
| Resilience by construction | Inherited from whichever AWS services the IaC picks | No runtime guarantee for the generated business logic (durable state, replay, multi-region active-active) |
| Agent runtime | AgentCore: microVM isolation, 8 h or 14 d sessions, identity, OTel | Session state is ephemeral or 1 GB filesystem; no durable execution; AWS only |
| Regulated deployment | FedRAMP High / IL-4/5 for Kiro and AgentCore in GovCloud | Applies to the tools, not the generated system; no European Sovereign Cloud evidence; no self-hosted option |
| Runtime you control | None; every runtime path is AWS | Full lock-in at runtime |

Summary: AWS covers the front of the lifecycle (spec, code, modernization, security testing, incident
response) with broad and well-funded products, and it holds US government authorizations for the tools. The
path from spec to a running system is assembled from AWS services by the customer, carries no
system-level governance gate or resilience guarantee, and always ends on AWS.
