# Governing AI with Akka Verify: walkthrough storyboard (generic)

The 15-minute Verify walkthrough, in two variants with one narrative: this generic one, and a Manulife one tailored
from it (`_internal/manulife-verify/narrative.md`, private). The audience is the AI governance team that will run
Verify across a company. Each concept is explained, then shown working in the Akka console.

The generic film uses the console's own demo company: its programs (Consumer lending AI, Hiring and HR AI, Internal
assistants, Workplace technology), its people (Alex Morgan, Jordan Lee, Priya Shah, Sam Okafor) and its systems. Loan
Applications, the system the modernize v5 film rebuilds on Akka, is a member of Consumer lending AI, so the two films
share one company. The film is built in four phases, each reviewed before the next, on the method of the modernize v5
film: concept parts drawn in the house style, console parts recorded in a 1024x576 window photographed at 3840x2160.

## The spine

**An AI governance team publishes one corporate set of controls, and Akka Verify applies it to every AI system,
tests each control before release, enforces it in production, and keeps it current as the systems, the regulations
and the threats change.**

## The phases

| Phase | Parts | Target | What it covers |
|---|---|---|---|
| 1. Governance is set up | 1 The mandate; 2 The people; 3 The corporate set and the programs | 4:15 | Why governance has to be continuous; who does what; programs, the corporate set and the five-step setup |
| 2. The first review | 4 Bringing the systems in; 5 The first review of one system; 6 Five kinds of control | 4:30 | Members and the gateway; one cycle on Loan Applications: Assess, Find, Author, Assemble, Review and analyze, Sign; the five mechanisms |
| 3. From controls to running code | 7 The risk team implements the controls; 8 Handed to engineering | 3:00 | Akka Specify builds each control's implementation from the signed bundle; staging tests and red-team campaigns; the implementation signature; the handoff to engineering and the platform team |
| 4. In production, and after | 9 In production; 10 When something changes; 11 Assurance; 12 The rollout, and close | 4:00 | Verdicts, Human, findings; triggers; evidence by regulation and packs; the recap |

The phases total about 15:45; each phase's storyboard trims to its target.

## Phase 1: Governance is set up

### Part 1. The mandate (drawn, about 1:05)

The bulb plain of the every-idea film, each bulb an AI system in production, named for the demo company's systems.

| Beat | Narration | Picture |
|---|---|---|
| 1.1 | A large company now runs AI in every part of its business: in lending, in hiring, in customer service, and in the assistants its employees use. | The plain, bulbs lighting one area after another; labels for four areas. |
| 1.2 | Each AI system falls under the regulations of every place it serves, and under the company's own policies. | Hairline lines from a few bulbs to region labels at the horizon (European Union, United Kingdom, United States). |
| 1.3 | Every week brings new security issues and new model configurations to test. | Small marks arrive on the bulbs, a few at a time, steadily. |
| 1.4 | This walkthrough follows an AI governance team as it runs that work in Akka Verify. | The plain steps back; the headline rises. |
| 1.5 | The team publishes one corporate set of controls, and Akka Verify applies it to every system, tests each control before release, and enforces it in production. | A ring closes around each bulb, area by area. Headline: "One corporate set of controls, applied to every AI system." |

### Part 2. The people (drawn, about 1:15)

A map of the people, in three columns for the three lines of defence, with the governance team in a band across the
top. Each person is a card: the role in large type, and one line for what they do in Verify. The card being spoken
about is lit; the others step back.

| Beat | Narration | Lit |
|---|---|---|
| 2.1 | Governing AI involves many people, and Akka Verify gives each of them one place to do their part. | The whole map, cards rising in. |
| 2.2 | The first line owns the AI systems: each system's owner, the engineering team that runs it, and the overseers who decide the cases that need human judgement. | First column: System owner; Engineering team; Platform team; Overseers. |
| 2.3 | The second line sets the controls and checks them: risk officers, the head of compliance, model risk management, the privacy office and information security. | Second column. |
| 2.4 | Inside the risk team, control implementers use Akka Specify to build and test each control before engineering receives it. | The Control implementers card, with a line to the Engineering team card. |
| 2.5 | Internal audit and the regulators receive a dated record of what was in force and what happened. | Third column: Internal audit; Regulators. |
| 2.6 | The governance team works across all of them, and sees every program from one place. | The top band. Headline: "Every person has one place to do their part." |

### Part 3. The corporate set and the programs (console, about 1:55)

| Beat | Narration | Screen and action |
|---|---|---|
| 3.1 | Akka Verify organizes governance into programs. | Verify > Programs, whole, top bar visible. |
| 3.2 | A program holds the AI systems that share an owner, a regulatory context, and the people who sign for them. | The list held; the Program, Owner and Systems columns lit. |
| 3.3 | This company runs a program for consumer lending, one for hiring and HR, and others for its internal assistants and workplace technology. | Each program's row lit in turn. |
| 3.4 | Each program records its owner, its head of compliance, where its systems are offered, its sectors, and the corporate set it adopts. | Consumer lending AI's home: the Program table, rows lit in order. |
| 3.5 | The corporate set is the governance team's own controls, published with a version, and every program that adopts it takes the whole set. | The Corporate set row, "corporate-controls 2026-Q4", lit. |
| 3.6 | Setting up a program takes five steps, and the hiring program is being set up now. | Hiring and HR AI, Set up, Step 1 of 5. |
| 3.7 | First, the program is named, and its purpose is written down. | The Name and Purpose fields lit. |
| 3.8 | Second, its systems are added, and each system belongs to exactly one program. | Step 2: Systems in this program; then the note "A system belongs to exactly one program." |
| 3.9 | Third, the regulatory context: where the systems are offered, the sectors they serve, and the company's role. | Step 3: the selected jurisdictions, sector and role lit in turn. |
| 3.10 | These answers decide which regulations apply to every system in the program. | The three groups held together. |
| 3.11 | Fourth, the roles: the program owner, the head of compliance, and the rules for who signs at each point. | Step 4: Program owner and Head of compliance cards. |
| 3.12 | No one signs a step they prepared. | The signer rules, lit. |
| 3.13 | Fifth, the whole setup is reviewed, and the program owner activates it. | Step 5: Review the program's setup. |
| 3.14 | Each part of the business now governs its own AI systems, under one corporate set. | Back to Programs, whole. Headline: "Each program governs its own systems under one corporate set." |

### Phase 1 close

Phase 1 ends on a held frame of the Programs list with the part's takeaway, then a short card naming phase 2: "The
first review of a system."

## Phase 2: The first review

### Part 4. Bringing the systems in (console and drawn, about 1:00)

| Beat | Narration | Picture and screen |
|---|---|---|
| 4.1 | Each program holds its AI systems as members, and each member carries a bundle, the signed set of controls the system must meet. | Console: Consumer lending AI's home, at its Bundles table; the table lit. |
| 4.2 | The consumer lending program has three members: Loan Applications, the Loan Origination Assistant, and the Loan Servicing Assistant. | Each member's row lit in turn: Loan Servicing Assistant, Loan Applications, Loan Origination Assistant. |
| 4.3 | AI systems built on other platforms join a program in the same way. | Drawn: the program as a frame holding the three Akka systems; a fourth card, an agent on another platform, rises into it. |
| 4.4 | The Akka gateway sits in front of their model calls and applies controls to that traffic. | Drawn: the Akka gateway appears between the agents and the models; each agent's model calls draw through it. |
| 4.5 | Akka guardrails are added to agents built elsewhere through the Akka SDK. | Drawn: a guardrail mark closes on the other platform's agent, labelled "Akka guardrails, through the Akka SDK". |
| 4.6 | The gateway's coverage shows how many agents call their models through it, and how many model calls went around it. | Console: Inference > Gateway; "Agents on the gateway 4 of 4" lit, then "Direct model calls 0". |

### Part 5. The first review of one system (console, about 2:30)

Cycle 1 of Consumer lending AI, the cycle that issued the first bundle of each of its three systems. Every phase
page is the console's own, in the demo data.

| Beat | Narration | Picture and screen |
|---|---|---|
| 5.1 | A review runs as a cycle of six phases, and each phase is signed by someone who did not prepare it. | Console: Consumer lending AI, Cycle 1; the six-phase strip lit. |
| 5.2 | This is the lending program's first cycle, which issued the first bundle for each of its systems. | The trigger and "Issues bundles for" rows lit. |
| 5.3 | In Assess, AI reads each system's code and suggests the facts about it, and the system's owner confirms them. | Console: Cycle 1 > Assess, "Review the answer sets"; the members' answer sets lit. |
| 5.4 | In Find, Akka Verify lists the requirements that apply to each system, from the regulations its facts bring in. | Console: Cycle 1 > Find, "Review the candidate lists"; the lists lit. |
| 5.5 | In Author, a risk officer writes any further control the program needs, in the language of risk, and Akka Specify drafts its technical form. | Console: Cycle 1 > Author, "Review the custom controls"; the line "each control is confirmed in the technical form Akka Specify wrote" lit. |
| 5.6 | In Assemble, each system's bundle is drafted, and the controls the corporate set mandates cannot be removed from it. | Console: Cycle 1 > Assemble, "Review the bundle drafts"; the drafts lit. |
| 5.7 | In Review and analyze, each control is given its destination: a test before release, enforcement in the running system, or the gateway. | Console: Cycle 1 > Review and analyze, "Review the destinations"; the destinations lit. |
| 5.8 | Any exception is proposed there, for a second person to decide. | The same page, its Exceptions lit. |
| 5.9 | In Sign and hand off, the head of compliance signs each system's bundle. | Console: Cycle 1 > Sign and hand off, "The bundle signature"; each system's bundle and its state lit. |
| 5.10 | Each phase is locked when it is signed, so the record shows who prepared it and who signed it. | Console: Cycle 1, the Phases table; the six "Locked" states lit. |
| 5.11 | A change to a system, a regulation, or the corporate set starts the next cycle automatically, so the review is continuous. | Console: Cycle 2; its phase strip lit (Assess and Find locked, Author in progress). |
| 5.12 | The lending program's second cycle started when its systems were first offered in the United Kingdom. | Cycle 2's Trigger row lit: "The program's systems are now offered in the United Kingdom". |

### Part 6. Five kinds of control (drawn, then console, about 1:00)

| Beat | Narration | Picture and screen |
|---|---|---|
| 6.1 | Akka Verify has five kinds of control. | Drawn: a thin table of the five kinds, a label column and a statement beside each; rows rise in. |
| 6.2 | A guardrail stops what must not happen, as it happens. | The Guardrail row lit. |
| 6.3 | A sanitizer removes what must not pass, such as personal details on their way to a log. | The Sanitizer row lit. |
| 6.4 | An evaluation scores what a system produced against a standard. | The Evaluation row lit. |
| 6.5 | A testing gate lets a release go ahead only when its tests pass. | The Testing gate row lit. |
| 6.6 | Human oversight puts a decision in front of a qualified person where judgement is required. | The Human oversight row lit. |
| 6.7 | Each control is either tested before release or enforced while the system runs. | Under the table, two labels: "Tested before release" and "Enforced while the system runs". |
| 6.8 | The Loan Origination Assistant's bundle in force holds forty-four controls of these kinds. | Console: Controls, with the Loan Origination Assistant active: Bundle v9, 44 controls; the Type column lit. |

Phase 2 ends on the Controls board held, with the takeaway "Each system's controls are reviewed, signed, and kept
current.", then the card naming phase 3: "From controls to running code."

## Phase 3: From controls to running code

### Part 7. The risk team implements the controls (drawn, then console, about 1:40)

Akka Specify taking in a signed bundle has no console screen; it is drawn (7.1 to 7.5).

| Beat | Narration | Picture and screen |
|---|---|---|
| 7.1 | Once a bundle is signed, the risk team's control implementers turn its controls into working code. | Drawn: the signed bundle, as a card, beside the control implementers. |
| 7.2 | Akka Specify takes the signed bundle and creates each control's implementation. | Drawn: the bundle passes into Akka Specify, a box, and the implementations come out of it. |
| 7.3 | Some implementations run tests: evaluations, red-team campaigns, and testing gates. | Drawn: the testing group lit: evaluations, red-team campaigns, testing gates. |
| 7.4 | Others enforce a control at runtime: guardrails, sanitizers, the gateway configuration, and the points where a person decides. | Drawn: the runtime group lit: guardrails, sanitizers, the gateway configuration, the points where a person decides. |
| 7.5 | The risk team validates and tests every implementation in staging, before engineering receives it. | Drawn: a Staging frame closes round both groups. |
| 7.6 | A red-team campaign attacks the system with crafted inputs, and each attack is either held or breaks through. | Console: Design > How it is checked > Tests, Red teaming open; the campaigns lit. |
| 7.7 | Here, two of eight attacks broke through in one campaign, and none of one hundred and eight broke through in the other. | The two campaigns' "Broke through" figures lit in turn: 2 of 8, 0 of 108. |
| 7.8 | An evaluation campaign scores the system's answers against the requirements its controls set. | The same page, Evaluations open; the campaigns lit. |
| 7.9 | Here, the notice writer met four of its six plain-language requirements, so that campaign is not met yet. | The notice writer's plain-language campaign, "4 of 6" and "Not met", lit. |
| 7.10 | Each result is recorded against its control as pre-production evidence. | Console: Loan Applications, implementation of bundle 1, "Pre-production evidence"; each control's state lit. |
| 7.11 | A control that has no evidence source is listed apart, so the signers see it before they sign. | The same page, "No evidence source" lit. |

### Part 8. Handed to engineering (console and drawn, about 1:25)

| Beat | Narration | Picture and screen |
|---|---|---|
| 8.1 | A bundle carries two signatures: one for its controls, and one for their implementation. | Console: Loan Applications, Bundle 1, "Signed, being implemented"; the Bundle signature row, then the Implementation signature row, lit. |
| 8.2 | The bundle signature approves the controls, and releases the development and test packs to the people who build them. | The Bundle signature row lit. |
| 8.3 | The implementation signature needs pre-production evidence for each control, or an exception for any control without it. | Console: the implementation page; Pre-production evidence, then No evidence source and Exceptions at implementation, lit. |
| 8.4 | That signature hands the implementations and their results to the system's engineering team, and the gateway configuration to the platform team. | Drawn: the risk team's card; the implementations and results travel to the Engineering team card, the gateway configuration to the Platform team card. |
| 8.5 | Engineering adds the enforcement to the system and runs the tests in its own pipeline. | Drawn: the Engineering team card lit, with "Adds the enforcement; runs the tests in its own pipeline". |
| 8.6 | The platform team deploys the gateway configuration. | Drawn: the Platform team card lit, with "Deploys the gateway configuration". |
| 8.7 | Where a control cannot be met yet, the system's owner proposes an exception, and a second person accepts or declines it. | Console: "Record an exception for" a control: Reason, Expires, Compensating control, and "A second person decides it" lit. |
| 8.8 | The bundle is then in force on the system. | Console: Loan Origination Assistant, Bundle 1, "In force"; the chip and the two signatures lit. Takeaway, then the card naming phase 4. |

Phase 3's takeaway is "Every control is implemented and tested before engineering receives it."; the card names phase
4: "In production, and after."

## Phase 4: In production, and after

The console's richest production data belongs to the Loan Origination Assistant, so each recording in parts 9 to 11
first makes it the active system, through the top bar's System menu.

### Part 9. In production (console, about 1:20)

| Beat | Narration | Picture and screen |
|---|---|---|
| 9.1 | In production, each control is enforced on the traffic it governs. | Console: Evidence > All verdicts, for the Loan Origination Assistant; the summary lit. |
| 9.2 | Every time a control runs, its result is recorded as a verdict against the bundle in force. | The verdicts table further down the same page, framed by a dissolve: the rows on the screen lit. |
| 9.3 | A verdict states whether the control was upheld or breached, where it ran, and why. | Console: one production guardrail verdict; Outcome, Environment and Reason lit. |
| 9.4 | Decisions that need human judgement wait under Human for a qualified overseer. | Console: Human > Waiting: 7 waiting; the tiles lit. |
| 9.5 | Here, the eligibility assessor referred a loan application, and an underwriter has a deadline to approve it, decline it, or ask for more. | Console: the held decision: "The eligibility assessor referred application A-1063. Approve it, decline it, or ask for more?", with its deadline. |
| 9.6 | Akka Verify records each overseer's training and authority, and it flags anyone who is not qualified to decide. | Console: Human > Officers; "K. Osei is not qualified to decide" lit. |
| 9.7 | A breach opens a finding, a recorded issue assigned to the owner of the control. | Console: Consumer lending AI's Findings; the open findings lit. |
| 9.8 | The owner closes the finding with evidence that the control holds again. | Console: the finding "Declined applicants can contest the decision": Source "A breach verdict", the owner, then the Close action lit. |

### Part 10. When something changes (console, about 0:50)

| Beat | Narration | Picture and screen |
|---|---|---|
| 10.1 | A change starts a review of the systems it touches. | Console: Consumer lending AI's home at Upcoming triggers. |
| 10.2 | A code change, a new regulation, a new version of the corporate set, an incident, a breach, or a review date raises a trigger. | Each trigger lit: Code changed, Corpus 2026-11, Periodic review. |
| 10.3 | Here, the engineering team changed the Loan Origination Assistant's code. | Console: "Code changed in the Loan Origination Assistant"; What changed lit. |
| 10.4 | Akka Verify compares the change with the bundle in force, and lists each item the change adds and whether the bundle covers it. | The Items table: each added item and "Bundle in force" lit. |
| 10.5 | The next cycle reviews those items, and a new bundle goes into force. | Console: Cycle 2, its phase strip lit. |

### Part 11. Assurance (console and drawn, about 1:20)

Tyler's ruling of 2026-12-05: every AI interaction is traced from the user to each tool and model, and every result of
a control is kept as tamper-resistant evidence that serves compliance, audit, regulators and legal holds. 11.1 to 11.4
are that scene.

| Beat | Narration | Picture and screen |
|---|---|---|
| 11.1 | Akka Verify traces every AI interaction, from the user through the agents to every tool and model they call. | Console: an AI trace of the Loan Origination Assistant: caller, duration, tokens, captures. |
| 11.2 | Each step of a trace records the agent, the model or tool it called, and how long the call took. | The trace's waterfall: the request, the eligibility assessor agent, its model calls and its tool calls, each with its duration, lit in turn. |
| 11.3 | Every result of a control is kept as evidence in a tamper-resistant record. | Drawn: verdicts drop into one record, which closes and seals; each entry chained to the one before. |
| 11.4 | The same evidence serves compliance, internal audit, regulators, and legal holds. | Drawn: four uses draw out of the record: compliance, internal audit, regulators, legal holds. |
| 11.5 | Evidence by regulation shows, for each regulation, the controls that stand behind it and their verdicts. | Console: Evidence > By regulation; the regulations table, its Status and Requirements lit. |
| 11.6 | An evidence pack gathers the record of a program or a system for a chosen period, for internal audit or a regulator. | Console: "What is the pack for?": Subject and Dates lit. |
| 11.7 | A legal hold keeps the records of a system, or of one control, for as long as a matter is open. | Console: Legal holds: the holds on the system and on one control lit, then Retention. |

### Part 12. The rollout, and close (console and drawn, about 0:35)

| Beat | Narration | Picture and screen |
|---|---|---|
| 12.1 | Each part of the business runs its own program, under one corporate set. | Console: Programs, whole; each program's row lit. |
| 12.2 | The governance team sees every program, and every system in it, from one place. | Programs held; the list lit whole. |
| 12.3 | Every control is written down and signed, tested before release, enforced in production, traced, and kept as evidence. | Drawn: the recap, a thin table of five lines lighting in turn; then the closing card. |

The recap's five lines: written down and signed; tested before release; enforced in production; traced; kept as
evidence. The closing card reads "Governing AI with Akka Verify".

## Screens drawn, not recorded

| Beats | Why |
|---|---|
| 4.3 to 4.5 | The console has no screen of a program's systems, the gateway and the models together; the gateway's own screen follows at 4.6. |
| 6.1 to 6.7 | The five kinds are a concept; the console's Controls board, with its Type column, follows at 6.8. |
| 7.1 to 7.5 | Akka Specify taking in a signed bundle has no screen; the nearest real screens (the tests and the pre-production evidence) follow at 7.6 to 7.11. |
| 8.4 to 8.6 | The handoff to engineering and the platform team happens outside the console. |
| 11.3 and 11.4 | The evidence record is a property of the store, not a screen. |
| 12.3 | The recap. |

## Facts and sources

- Programs, setup steps, roles, signer rules, corporate set: `_internal/manulife-verify/research-roles.md` (console
  integration/2026-12-04; akka CLI origin/main).
- "No one signs a step they prepared": programs/phaselock.go, the `author-signs` refusal.
- The corporate set is adopted whole by each program's drafts: programs/drafts.go:191.
- The weekly line is Tyler's wording of 2026-12-05.
- The handoff from control implementers to engineering is as Tyler described it on 2026-12-05.
- Members, bundles, cycles and their phases, triggers, findings, holds, packs, verdicts and the Human screens: the
  console's demo data (kc-film-v5, modules/verify), recorded with the Loan Origination Assistant active for parts 8 to 11.
- The two signatures, and what the implementation signature needs: modules/verify/programs/sign/SignPages.tsx (the
  "Two signatures" help and the implementation screen's comment).
- The five kinds of control are the console's control types: Guardrail, Sanitizer, Evaluation, Gate and Human.
- Specify creating each control's implementation, the risk team validating it and handing the results to engineering,
  continuous automated reviews, and the traced and tamper-resistant evidence: Tyler's rulings of 2026-12-05.
