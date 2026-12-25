# Governing AI at Manulife with Akka Verify: narrative (first draft)

A film of about 15 minutes for Manulife's AI governance team, the people who will run a global, corporate rollout of
Akka Verify. It names Manulife. It is private to Manulife: its sources stay in this gitignored folder and it is never
published. It explains each concept as it arrives, then shows it working in the Akka console. Facts come from
`research-roles.md` (the product's code) and `research-regulations.md` (the regulatory corpus). Every line is a draft.

## The spine

**Manulife's AI governance team publishes one corporate standard for AI, and Akka Verify applies it to every AI
system in every region, tests it before release, enforces it in production, and keeps it current as the systems, the
regulations and the threats change.**

The film follows the rollout in the order the team will run it: the people, the structure, the systems, one system's
first review, testing, production, change, and assurance. One system is followed through the whole procedure; the
others appear where they show something new.

## Who appears in the film

Each person is shown as a role with what they do in Verify and the screen where they do it. The film groups them by
the three lines of defence an insurer already uses.

| Line | Persona | What they care about | What they do in Verify |
|---|---|---|---|
| Corporate | The global AI governance team | One standard, applied everywhere, with a view of every system | Publishes the Manulife corporate set of controls; sets up each program; watches coverage across programs |
| Corporate | The chief risk officer and the board risk committee | Which risks each AI system carries, and whether each is governed | Read the compliance view and the evidence by regulation |
| First line | Business owners in each segment (Canada, the United States through John Hancock, Asia, Global Wealth and Asset Management) | Releasing AI without waiting on a committee | Own their systems as members of a program; answer the facts about each system |
| First line | The AI system owner (one per system) | Knowing what the system must do, and releasing it on time | Answers the facts about the system in Assess; proposes exceptions where a control cannot be met yet |
| First line | The system's engineering team, on Akka or on another platform | Receiving controls that are ready to run, with clear instructions | Take over the implementations the risk team hands them: add the guardrails and sanitizers to the system (through the SDK for agents built elsewhere), run the tests in their pipeline, and operate them in production; close findings assigned to them |
| First line | The platform team | Every model call passing through the gateway | Deploy the gateway configuration; watch gateway coverage |
| Second line | The risk team's control implementers | Every signed control implemented and proven before it reaches engineering | Run Akka Specify on the signed control bundle; Specify creates the implementations for testing (evaluations, red-team campaigns, testing gates) and for runtime enforcement (guardrails, sanitizers, gateway configuration, oversight points); validate and test them; hand the results to the engineering team |
| First line | Overseers: underwriters, claims adjusters, advisors | Deciding the cases that need human judgement, quickly | Answer held decisions under Human; their training and authority are recorded |
| Second line | Regional risk officers | Their region's regulations, in their own words | Write controls in risk language; review and sign each phase |
| Second line | Heads of compliance | That nothing is signed by the person who prepared it | Sign at each lock point; accept or decline exceptions; place legal holds and set retention |
| Second line | Model risk management (OSFI E-23) | Every model validated before use and monitored after | Own the testing gates and evaluations; read the pre-production evidence before the implementation signature |
| Second line | Privacy offices | Personal information protected under each region's law | Own the sanitizers |
| Second line | Information security and the red team | The threat landscape | Own the guardrails; run red-team campaigns |
| Third line | Internal audit | An independent, dated record | Receive evidence packs |
| Outside | Regulators (OSFI, the state insurance departments, the Insurance Authority in Hong Kong, MAS) | What was in force, and what happened | Receive evidence packs, organised by regulation |
| Outside | Vendors | Their part of a control | Provide attestations |

## Use cases the film uses

Illustrations to confirm with Tyler and Manulife; each is chosen to show one kind of control.

| System | Segment | Built on | What it shows |
|---|---|---|---|
| Claims triage agent | United States (John Hancock) | Akka | The system followed end to end |
| Underwriting assistant | Canada | Akka | Human oversight: cases above an authority limit wait for an underwriter |
| Advisor assistant | Global Wealth and Asset Management | Another platform | The gateway and Akka guardrails added through the SDK |
| Customer knowledge assistant (retrieval over policy documents) | Asia (mainland China) | Another platform | Sanitizers for personal information under PIPL; content labelling |
| Contact-centre agent | Asia (Hong Kong) | Akka | Red-team testing and guardrails against hidden instructions |

## The handoffs between risk and engineering

The film's central loop. The risk team does most of the work: Akka Specify takes the signed control bundle and creates
the implementations each control needs, either to run its testing or to enforce it at runtime. The risk team validates
and tests those implementations, then hands them to the system's engineering team to take over, run and operate. The
console shows both sides.

| Step | Who | What happens | Where |
|---|---|---|---|
| 1 | Risk officer | Works out the facts, the requirements that apply and the controls for the system | Cycle > Assess, Find, Author |
| 2 | Program owner or compliance | Sets each control's destination: test, runtime enforcement, the gateway, or a third party | Cycle > Review and analyze |
| 3 | Signers | Sign the control bundle | Sign |
| 4 | The risk team's control implementers, with Akka Specify | Specify takes the bundle and creates each control's implementation: evaluations, red-team campaigns and testing gates for testing; guardrails, sanitizers, the gateway configuration and oversight points for runtime enforcement | Ideas, with the bundle as the idea's source |
| 5 | The risk team | Validates and tests the implementations; each result is recorded against its control | Adversarial; Evaluations; Evidence > By control |
| 6 | The risk team, to engineering | Hands the implementations and their results to the system's engineering team, and the gateway configuration to the platform team | Sign (the implementation signature) |
| 7 | Engineering and the platform team | Take over: add the enforcement to the system, run the tests in their own pipeline, deploy the gateway configuration | The system's own pipeline; gateway coverage |
| 8 | System owner, to compliance | Proposes an exception for a control that cannot be met yet; a second person accepts or declines it | Review and analyze; Sign |
| 9 | Production, to risk | Every check returns as a verdict; held decisions go to overseers; a breach opens a finding assigned to the control's owner, closed with evidence | Evidence; Human; Findings |
| 10 | Engineering, to risk | A code change raises a trigger, and the next cycle starts | Programs > Triggers |

## The film, part by part

| Part | Minutes | Concept explained | Shown in Akka | It ends on |
|---|---|---|---|---|
| 1. The mandate | 1:00 | Manulife runs AI in every segment, under the regulations of each region, and the AI changes every week. Governance has to be one standard, applied everywhere and kept current. | Drawn: Manulife's segments and their AI systems on the bulb plain | One corporate standard for AI, applied to every system in every region. |
| 2. The people | 1:30 | The three lines of defence, and each persona's part in Verify (the table above). | Drawn: the persona map; each persona's screen named | Every persona has one place to do their part. |
| 3. The corporate set and the programs | 1:45 | The governance team publishes the Manulife corporate set: the controls every system must carry, drawn from frameworks such as the NIST AI RMF, ISO/IEC 42001 and OWASP, and from OSFI's guidance. Each segment runs its own program, with its own jurisdictions, roles and signers, and adopts the corporate set whole. | Verify > Programs; a program's setup: scope, members, context (jurisdictions, sectors), roles and signer rules; the corporate set adopted | Each segment governs its own systems under one corporate set. |
| 4. Bringing the systems in | 1:30 | Systems on Akka and systems already running elsewhere join a program. The gateway takes in other platforms' model traffic; Akka guardrails are added to agents built elsewhere through the SDK. | A program's members; gateway coverage (calls through the gateway versus direct) | Every system joins a program, whatever it was built on. |
| 5. The first review of one system | 2:30 | A review cycle in six phases, on the claims triage agent: Assess (AI reads the code and suggests the facts; the owner confirms), Find (the requirements that apply: the NAIC model bulletin, New York DFS Circular Letter 7, Colorado's insurance regulation), Author (a risk officer writes a control in risk language; Specify drafts its technical form), Assemble (the corporate set adopted; its mandated controls cannot be removed), Review and analyze (exceptions, accepted by a second person), Sign. Each phase is signed by someone who did not prepare it. | Cycle > Assess, Find, Author, Assemble, Review and analyze, Sign; the Controls board | Every control on the system is written down, decided and signed. |
| 6. Five kinds of control | 1:00 | Guardrails, sanitizers, evaluations, testing gates and human oversight. Each is implemented by the risk team, either as a test or as runtime enforcement, and operated by engineering. | The Controls board's rows by mechanism | Each kind of control is implemented by the risk team and operated by engineering. |
| 7. The risk team implements the controls | 2:00 | Akka Specify takes the signed control bundle and creates each control's implementation, for testing or for runtime enforcement. The risk team's control implementers validate and test them in staging: evaluations and red-team campaigns, each result recorded against its control. Model risk management reads that evidence. | The Specify idea opened from the bundle; Adversarial (a red-team campaign); Evidence > By control | Every control is implemented and tested by the risk team before engineering receives it. |
| 8. Handed to engineering | 1:30 | The implementation signature hands the results to the claims agent's engineering team and the gateway configuration to the platform team. Engineering adds the enforcement to the system and runs the tests in its own pipeline. The system owner proposes an exception where a control cannot be met yet, and a second person decides it. | Sign (the implementation signature and what it releases); gateway coverage | Engineering receives controls that are ready to run. |
| 9. In production | 2:00 | The platform team deploys the gateway configuration, and each control is enforced on the traffic it governs. Every check is recorded against the version in force. Decisions that need judgement wait for a qualified overseer. A breach opens a finding assigned to the engineering team that owns the control, and they close it with evidence. | Evidence > All verdicts and By control; Human > Waiting, an event, Officers | Every check of every control is recorded. |
| 10. When something changes | 1:00 | The engineering team's next code change, a new regulation, a new version of the corporate set, an incident or a breach raises a trigger, and a new cycle starts for the systems it touches. | Programs > Triggers; "What changed"; a cycle started | Every change starts a review of the systems it touches. |
| 11. Assurance | 1:15 | Internal audit and regulators receive dated packs, organised by regulation, with legal holds where needed. | Evidence > By regulation, Compliance, Findings, Packs, Holds | The record answers an auditor or a regulator by regulation, dated and complete. |
| 12. The rollout, and close | 0:45 | The rollout runs segment by segment under one corporate set; the governance team sees every program from one place. Recap of the takeaways. | Programs, with every segment's program | Recap and closing card. |

The parts total 17:45; the storyboard trims parts 1 to 4 to bring it to 15.

## How it is made

The method of the modernize v5 film: concept parts drawn on the bulb plain in the house style, procedure parts as real
console screens recorded at a half-size window and shown sharp and large, one idea per scene, the subject lit and the
rest stepped back. The console screens need a Manulife fixture: programs for the four segments, the five systems above,
a corporate set, roles named for Manulife's functions, and verdicts, human events, findings and packs for the claims
triage agent. The existing Verify demo fixture ("Consumer lending AI") is the starting point.

## Open items

1. **Log evaluation of external agents.** Left out of the Manulife film for the first rollout (Tyler, 2026-12-05).
2. **Corpus gaps for Manulife's footprint.** Quebec Law 25, the Philippines, Malaysia and Indonesia have no corpus
   entries; Hong Kong and Japan have no binding insurance AI guidance in the corpus. The film names only what the corpus
   holds.
3. **Regions in the product.** A program has no region or business-unit hierarchy; the film models each segment as a
   program under one corporate set. Confirm that is how Manulife will organise it.
4. **Use cases and roles.** The five systems and the persona names are illustrations. Replace them with Manulife's own
   wherever Tyler can share them.
5. **The handoff as Tyler described it (2026-12-05).** Akka Specify takes a control bundle and creates the
   implementations needed for testing or for runtime enforcement; risk teams do most of this and hand the results to
   the dev team. The code today releases development and test packs at the bundle signature and the gateway
   configuration at the implementation signature; the Specify step that consumes a bundle was not found, and production
   verdicts are not loaded yet. The film shows the flow as Tyler described it, under the rule that unreleased
   capabilities are written as shipping.
6. **Figures.** Corpus counts are recounted from origin/main with the corpus script before any is spoken.
