# Akka Verify commercial: concepts

This file holds the concepts for the three-minute Akka Verify commercial, written on 2026-12-04 for Tyler to
choose from. No script exists yet. The facts come from `research.md`, and the model is the Optimize commercial
(`../optimize-film/storyboard-commercial.md`, 3:36, 32 beats). Every narration line below is a draft and is
Tyler's to reword. The concept titles are working titles. Each concept targets 3:10 to 3:30.

## The film's one sentence

**Akka Verify enforces a signed version of your rules on every AI system, and calls for a review whenever the
system or the law changes.**

## The theme in plain words

Tyler's theme was "turning risk into software", and he called its wording not quite right. The plain form of
the theme that `research.md` supports is: **Your rules for AI are released the way your software is released.**

Each rule is written in a file kept with the system, approved in a signed version, enforced by the running
system, and reviewed when the system or the law changes. The risk office can then change its rules as often as
the builders change the system, and two people sign every version.

| The theme as asked | What `research.md` supports | What the film says |
|---|---|---|
| Turning risk into software | Controls are rows in a plain file in the system's folder. | "Each rule is written as a control the system can enforce." |
| Versionable | Two people sign each approved set. A signed version never changes. The newest is in force, and the next one supersedes it. Two versions can be compared. | "Two people sign every version of the rules." |
| Testable | No control is run as a test before release. Each check of each control at runtime is recorded as Upheld, Breached or Inconclusive. | "The system enforces the version in force, and records each check." The film claims no test before release. |
| AI creates the protected systems and their guardrails | The AI agents of Akka Specify build the system, and its guardrails are built against the controls. | "The AI agents that build the system build its guardrails." |
| AI generates the evidence | The running system records each check, and people record their decisions. AI reads the code and suggests the risk answers, and a person confirms each one. | "AI reads the code, and a person confirms each answer." The film never says that AI writes a control or generates the record. |
| At the speed of software | A code change or an update to the regulations raises a trigger for a review. A person starts the review. | "A change to the system or the law calls for a review." |

## Audience

The film is addressed to a chief risk officer and a chief AI officer, and it names both.

| Who | What they ask | The takeaway that answers it |
|---|---|---|
| The chief risk officer | Which rules does each system follow today, and who approved them? | The system enforces the version in force, and two people signed it. |
| The chief AI officer | How long does each release wait for its review? | A change to the system calls for the review, and a person starts it. |
| The chief risk officer | What happens when the law changes? | A change in the law calls for a review the same way. |
| The chief AI officer | Who builds what the rules require? | The AI agents that build the system build its guardrails. |

The chief risk officer owns the rules and answers for them to the board and the regulator. The chief AI officer
owns the systems and the pace of their releases. The film says the rules can change as often as the systems, so
it speaks to the owner of each. The approved positioning names the same two sides: "Risk teams govern every
agentic system without waiting on its developers." The Optimize commercial also addresses the chief AI officer,
so the two commercials share a viewer.

A general counsel asks which law applies and which rules were in force when a decision was made. The film
answers both questions in the chief risk officer's part. Concept B opens on a new law and addresses the general
counsel by name.

## The words the film uses

| The film says | Where the console and the walkthrough say |
|---|---|
| A rule | A requirement |
| A control, introduced once as a rule written so that a system can enforce it | A control |
| A signed version of the rules | A signed version |
| A review | A cycle |
| The library of regulations | The corpus |
| The answers about the system | The risk answers |
| The result of a check | A verdict |
| A decision that waits for a person | A held event |

## Concept A: Every AI rule

**Audience.** Concept A addresses a chief risk officer and a chief AI officer.

**Spine.** One fair-lending rule is followed from a sentence in a policy document to a signed version that the
lending system enforces, and every other rule on every system is then shown going the same way.

**Example.** The system is Loan origination, the lending system that the every-idea film and the Optimize
commercial follow. The rule is a fair-lending rule: an applicant who is declined must be told the specific
reasons. The rule is the adverse-action requirement of the US Equal Credit Opportunity Act, and the regulatory
corpus holds it. The film names no lender. The film shows two versions of the rules and gives no count of the
rules in either version, which keeps it apart from the keynote's three-version loan example.

| Part | What it says | Target | Takeaway headline |
|---|---|---|---|
| The rules | Every AI system in production must follow rules. The rules are in documents, and a committee reviews each system on a fixed schedule. The two officers ask their questions, and the film's one sentence answers them. | 0:30 | Akka Verify enforces a signed version of your rules on every AI system, and calls for a review whenever the system or the law changes. |
| One rule, written down | The film picks one rule: a declined applicant is told the specific reasons. A review matches the lending system against a library of 241 regulations and frameworks and lists the requirements that apply. AI reads the system's code and suggests the answers about the system, and a person confirms each one. The risk office writes the rule as a control: one line that says what must be true and what checks it. | 0:35 | Each rule is written as a control the system can enforce. |
| Built into the system | The AI agents of Akka Specify build the lending system. The same agents build the guardrail for this control, a check that runs inside the system before a decline is sent. This part names the Akka Agentic AI Platform once, as the platform on which the builders and the risk office work from the same controls. | 0:25 | The AI agents that build the system build its guardrails. |
| Signed | Two people sign the rules for the lending system as version one. One of the two took no part in preparing it. A signed version never changes. | 0:20 | Two people sign every version of the rules. |
| In force | Version one is in force. An applicant is declined, and the reasons go out with the decision. The system records the result of each check against the version in force. Where a rule calls for a person, the decision waits for a named officer. The chief risk officer's question now has its answer on screen: the version in force and its two signers. | 0:35 | The system enforces the version in force, and records each check. |
| A change arrives | The lending team changes how the agent assesses an application. The change calls for a review, and a person starts it. AI reads the new code and suggests which answers have changed, and a person confirms them. The risk office changes its rules. Every difference between the two versions is listed, and two people sign version two. Version two supersedes version one. A new regulation calls for a review the same way. | 0:40 | A change to the system or the law calls for a review. |
| The close | Every system on the plain carries its own signed version. The film recaps, shows the mark, and gives a contact line. | 0:25 | Apply any control to any AI system. |

The parts total 3:30.

**Opening beats.**

1. Every AI system you put into production must follow rules: laws, regulations, and your own policies.
2. Today those rules are written in policy documents, and a committee reviews each system against them on a
   fixed schedule.
3. A chief risk officer asks which rules each system follows today, and who approved them.

Beat 4 is the chief AI officer's question, "A chief AI officer asks how long each release must wait for that
review." Beat 5 is the film's one sentence.

**Closing beats.**

1. With Akka Verify, your rules can change as often as your AI systems do, and two people sign every version.
2. Apply any control to any AI system.
3. Contact us, and we will show you which rules apply to your AI systems.

The second closing beat is the approved positioning headline, and it stands with the AKKA mark as "Own your
intelligence" does in the Optimize commercial. The beat before these three is "Every other rule is kept the same
way, on every AI system you own."

**What the viewer sees.** The film is drawn throughout in the Optimize style, on the plain of yellow bulbs from
the every-idea film. No console screenshot appears. The rule's own words stay on screen from the second part to
the close, and each part changes their state.

| Mark | Meaning |
|---|---|
| A yellow bulb | A system in production |
| A line of words above a bulb | One rule, in the words of the policy document |
| A row in a sheet beside the bulb | The rule written as a control |
| Two person marks on the sheet, and a version label on a rail | A signed version |
| A point of light leaving the bulb | One decision the system makes |
| A tick on a light as it passes the sheet | One check, with its result |
| A person mark beside a waiting light | A decision that waits for a named officer |

The plain, the person mark, the tick and the version label already carry these meanings in the two approved
commercials, so the film reads as the third of the series and uses the existing engine. The console's Controls
and Evidence screens are being reworked, and a captured screen would be retaken at each change. The rail of
signed versions and the names of the results are taken from the console, so the commercial and the walkthrough
agree.

**Weakness.** The chief AI officer's question has no figure for an answer, because `research.md` holds no
measured length for a review.

## Concept B: Every new law

**Audience.** Concept B addresses a chief risk officer and a general counsel. The story opens on a statute, and
the general counsel is the officer who reads a statute first.

**Spine.** A new law about AI is followed from the day it passes to the day a claims system enforces it as a
signed rule, and a person decides at each step.

**Example.** The system is Claims processing, drawn as an insurer's agent that recommends approving or denying a
request for treatment. The rule is a state law that a licensed professional must review and approve every denial
that an AI system recommends. US states have passed laws of this kind, and the regulatory corpus holds them. The
film names no state and no insurer.

| Part | What it says | Target | Takeaway headline |
|---|---|---|---|
| A new law | A state passes a law about the denials an AI system recommends. The general counsel asks which systems the law covers. The chief risk officer asks when each system will follow it, and who will sign. The film's one sentence answers them. | 0:25 | Akka Verify enforces a signed version of your rules on every AI system, and calls for a review whenever the system or the law changes. |
| The systems it covers | The law enters the library of regulations. The library holds 241 regulations and frameworks, and 91 of them carry financial penalties. The update calls for a review, and a person starts it. The review matches the law against the confirmed answers about each system and lists what the law requires of the claims system. | 0:30 | The review lists what the law requires of each system. |
| The rule, written | The risk office writes the law as a control and names the person who decides: a licensed reviewer approves every recommended denial. | 0:25 | People write each rule, and name who decides. |
| The system, changed | The AI agents of Akka Specify change the claims system, so that a recommended denial waits for the reviewer. | 0:25 | The AI agents that build the system change it to follow the rule. |
| Signed | Every difference from the last version is listed. Two people sign the new version, and one of them took no part in preparing it. The new version supersedes the last one. | 0:25 | Two people sign, and the new version is in force. |
| In force | The agent recommends a denial. The denial waits for a named officer, and the officer decides. The system records the decision and the result of the check against the version in force. The record can be read by regulation. | 0:35 | A person decides every denial under the version in force. |
| The close | The next law is handled the same way on every system. The film recaps, shows the mark, and gives a contact line. | 0:25 | Apply any control to any AI system. |

The parts total 3:10.

**Opening beats.**

1. A state passes a law that a licensed professional must approve every claim denial an AI system recommends.
2. A general counsel asks which of the company's AI systems the law covers.
3. A chief risk officer asks when each of those systems will follow the law, and who will sign for it.

**Closing beats.**

1. With Akka Verify, a new law becomes a signed rule in every system it covers, and a person decides at each
   step.
2. Apply any control to any AI system.
3. Contact us, and we will show you which laws cover your AI systems.

**What the viewer sees.** The film mixes drawing with real console screens. The law's arrival and the systems
it covers are drawn on the plain: the law is a hairline that crosses the ground and passes over the bulbs it
covers. Real console screens appear full-frame at three moments: the Triggers page with the update, the two
versions compared, and the Human page with the denial waiting. A general counsel judges the record itself, and
these three screens hold few rows and read at full size. The Controls and Evidence screens are being reworked,
so each capture would be retaken when they ship.

**Weakness.** Concept B shows a change in the law and no change to the system, so the chief AI officer's
question about releases goes unanswered. The fourth part of Concept B also needs a fact that `research.md` does
not state, listed at the end of this file.

## Concept C: Every release

**Audience.** Concept C addresses a chief AI officer first and a chief risk officer second. The story is told
in the builder's unit, the release.

**Spine.** One release of one AI system is followed from the code change to production: the change calls for the
review of the system's rules, and the review ends with two signatures.

**Example.** The system is Service desk, a customer service agent. In this release the team gives the agent a
new ability: it reads a customer's payment history to answer a question about a charge. The rule is a card-data
rule: card numbers are masked before a model reads them. The rule applies the payment card industry's security
standard, which the regulatory corpus holds. The film names no company.

| Part | What it says | Target | Takeaway headline |
|---|---|---|---|
| The release | Each release changes what an AI system does. The chief AI officer asks how long each release waits for its risk review. The chief risk officer asks what has changed in the system since its rules were last signed. The film's one sentence answers them. | 0:30 | Akka Verify enforces a signed version of your rules on every AI system, and calls for a review whenever the system or the law changes. |
| What changed | The team's change calls for a review, and a person starts it. AI reads the new code and suggests which answers about the system have changed: the system now reads payment records. A person confirms the answer. | 0:30 | AI reads the code, and a person confirms what changed. |
| The rules that now apply | The review matches the confirmed answers against the library of 241 regulations and frameworks and lists the requirements that now apply. The risk office writes one of them as a control: card numbers are masked before a model reads them. | 0:25 | The review lists the rules that now apply. |
| Built with the feature | The AI agents of Akka Specify build the new ability, and they build the masking with it, against the control. | 0:25 | The AI agents that build the feature build the masking with it. |
| Signed and released | Every difference from the last version of the rules is listed. Two people sign the new version. The release goes to production with the new version in force. | 0:25 | The release and its rules reach production together. |
| In production | A customer asks about a charge. The card number is masked before the model reads it. The system records the result of the check against the version in force. | 0:30 | The system enforces the version in force, and records each check. |
| The close | The same review is called for by every release of every system. The film recaps, shows the mark, and gives a contact line. | 0:25 | Apply any control to any AI system. |

The parts total 3:10.

**Opening beats.**

1. Each release changes what an AI system does.
2. A chief AI officer asks how long each release must wait for its risk review.
3. A chief risk officer asks what has changed in the system since its rules were last signed.

**Closing beats.**

1. With Akka Verify, each release calls for a review of the system's rules, and the review ends with two
   signatures.
2. Apply any control to any AI system.
3. Contact us, and we will show you how one of your AI systems would be reviewed.

**What the viewer sees.** The film is drawn. Two rails run the width of the frame: the system's releases above,
and the signed versions of its rules below. The camera travels along the rails at an even pace, and each part's
drawing stands between them. The Akka Specify commands panel from the every-idea film is docked for the fourth
part. The rails are a release line, the chief AI officer's own picture of the work, and they show a review
beginning at a change and ending at two signatures.

**Weakness.** The fifth part's headline is true of the one release the film follows. `research.md` records no
rule that stops a release without a signed version, so the headline cannot be stated as a guarantee. Concept C
also shows no change in the law.

## Recommendation

Concept A, Every AI rule, is the recommendation.

Concept A is the only concept that shows both a change to the system and a change in the law, so one example
answers both officers. Concept A stands on the plain, the marks and the seven-part structure of the two approved
commercials, so it reads as the third film of the series and uses the existing engine. Every part of Concept A
is supported by a row of `research.md` that holds, and Concepts B and C each need one claim that `research.md`
does not state.

Concept A already carries the strongest material of the other two concepts. The new law of Concept B is one
beat of its sixth part. The code change of Concept C, AI reading the code, and the agents building the guardrail
are its second, third and sixth parts.

## Claims left out because `research.md` does not support them

- **"A control is tested before it comes into force."** The Optimize commercial says a routing rule is tested on
  last week's requests before it is used, and the parallel line would have suited this film. `research.md`
  records that no code runs a control as a test before release.
- **"AI writes the rule from the law."** No model writes a control. People author and confirm every control.
- **"AI generates the record."** The running system records each check, and people record their decisions and
  attestations.
- **"A new law is in force within a week", or any other length for a review.** `research.md` holds no measured
  time. A person starts each review, and people sign each version.
- **"The review is held once a year, and the system changes every week."** The brief gives this as the
  executive's situation. `research.md` holds no frequency, so the opening says "on a fixed schedule".
- **"The review starts by itself."** A change raises a trigger, and a person starts the review. The film says a
  change "calls for" a review.
- **"Every decision is checked against every rule."** `research.md` records that each check of each control is a
  verdict against the version in force, and it does not record that every control is checked on every decision.
- **"No release reaches production without a signed version of its rules."** `research.md` records no such
  stop. Concept C's fifth part describes one release only.
- **"Akka names the systems a new law covers as soon as the law is added."** `research.md` records that an
  update to the corpus raises a trigger and that Find matches the corpus to a system, and it does not record
  that the trigger lists the systems. Concept B's second part describes the review's own matching.
- **"The AI agents build the step where a decision waits for a person."** `research.md` names guardrails,
  sanitizers and evaluators as what the system declares against its controls, and it does not say that the
  agents build a human control. Concept B's fourth part needs this checked before it is written.
- **How soon a new law enters the library.** `research.md` says the corpus is pinned by version and gives no
  schedule for its updates.
- **"A version can be restored."** The Optimize commercial returns work to the proven model, and a return to an
  earlier signed version would have been the parallel. `research.md` records only that each later version
  supersedes the one before.
- **Red-team attacks as checks of the rules.** The red-team results are not yet part of the Verify verdicts.
- **"The record satisfies a regulator."** `research.md` records dated evidence packs and views by regulation,
  and it records no acceptance by any regulator.
- **A count of the rules that apply to the lending system, and any saving in cost, time or fines.**
  `research.md` holds the corpus counts and no figure for one system or one customer.
- **"Kept in Git, as code is."** The signed versions are the version record, and the companion makes no Git
  commits.
