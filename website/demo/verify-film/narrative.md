# Akka Verify commercial: narrative (working title "Every AI control")

Concept A from `concepts.md`, as Tyler reshaped it on 2026-12-05. The commercial uses the words risk, controls and
governance. Review is continuous and automated. Human oversight is one of the kinds of control, not a step on every
change. What sets Akka Verify apart is enforcement: each control is tested and red-teamed in staging, and placed in the
running AI system on the traffic it governs, including AI systems not built on Akka. Fable writes the beat-by-beat
script from this.

**Audience.** The most senior people in the company: the chief executive and the board, with the chief risk officer
and the chief AI officer who answer to them. The film asks their questions: which risks each AI system carries, how each
risk is governed, and whether governance keeps pace with how fast the AI systems change.

**The film's one sentence.** Akka Verify turns each control your risk officers describe into one that is tested before
release and enforced inside every running AI system, and it keeps the controls current as the systems, the regulations
and the threats change.

**Spine.** To govern an AI system, each identified risk needs a control. Controls come from AI regulations and
frameworks, from corporate policies, and from the threat landscape. Risk officers have five kinds of control:
guardrails, sanitizers, evaluations, testing gates and human oversight. A risk officer describes what each control
requires; Akka uses AI to create its implementation, validate it and test it. Akka then enforces the control twice: with
tests and red-team attacks in staging, and inside the running system, on the traffic between people, users, tools,
models, memory and agents. Every AI interaction is traced from the user to each tool and model, and every result of a
control is kept as tamper-resistant evidence for compliance, audit, regulators and legal holds. AI systems already deployed, and not built on Akka, are governed the same way.

**Example.** A lending system, with one control of each kind:

| Kind | What it does, in the film's words | The lending system's control | Source |
|---|---|---|---|
| Guardrail | Stops what must not happen, as it happens. | An instruction hidden in an uploaded document cannot change a credit decision. | The threat landscape |
| Sanitizer | Removes what must not pass. | No applicant's personal details are written to a log. | The bank's privacy policy |
| Evaluation | Scores what the system produced against a standard. | Every decline gives the applicant the specific reasons. | The Equal Credit Opportunity Act |
| Testing gate | Lets a release go ahead only when its tests pass. | No release ships until the red-team tests pass. | The bank's model risk policy |
| Human oversight | Puts a decision in front of a person where judgement is required. | A loan above the bank's limit waits for a credit officer. | The bank's lending policy |

| Part | What happens | Takeaway on screen |
|---|---|---|
| 1. The question (0:20) | Every AI system in production carries regulatory, policy and security risk. Today governance is periodic: a committee reviews each system against policy documents on a fixed schedule. The AI changes every week, and the leadership asks how governance keeps up. | The film's one sentence. |
| 2. A control for every risk (0:25) | AI reads the lending system's code and identifies its risks. Each risk needs a control, drawn from 241 regulations and frameworks, the bank's own policies, and the threat landscape. | Every identified risk is governed by a control. |
| 3. Five kinds of control (0:30) | Risk officers govern with five kinds of control: guardrails, sanitizers, evaluations, testing gates and human oversight. Each is shown once on the lending system, in one plain clause (the table above). | Risk officers have five kinds of control. |
| 4. Described, built and tested (0:30) | The risk officer describes what each control requires, in their own words. Akka uses AI to create the control's implementation, validate it and test it, through Akka Specify. In staging, Akka runs tests and red-team attacks against the system for every control, and the release waits until they pass. | Every control is tested before release. |
| 5. Enforced in production (0:30) | Akka places each control inside the running system, on the traffic it governs: between the system and its users, the people who oversee it, its tools, its models, its memory and other agents. A hidden instruction is stopped; no personal details reach a log; a large loan waits for a credit officer. Every check is recorded. The Akka Agentic AI Platform is named once. | Every control is enforced inside the running system. |
| 5b. Traced, and kept as evidence (0:23) | Akka Verify traces every AI interaction, from the user through the agents to every tool and model. Every time a control runs, its result is kept as evidence in a tamper-resistant record. The same evidence serves compliance, internal audit, regulators and legal holds. | Every interaction is traced, and every result is kept as evidence. |
| 6. The AI you already run (0:30) | Most companies already run models and agents that were not built on Akka, and the same controls apply to them. The Akka gateway sits in front of their model traffic and applies controls to it. Agents built elsewhere are evaluated from their logs. Akka guardrails are added to other agents through the Akka SDK. | Every control applies to the AI you already run. |
| 7. A change arrives (0:20) | The lending team changes the system. The change is detected, every difference from the controls in force is listed, and version two is tested and goes into force. A new regulation or a new threat is handled the same way. | Every change to the system, a regulation or a threat is reviewed automatically. |
| 8. Close (0:20) | Every system on the plain carries its own controls, Akka-built or not. "With Akka Verify, governance is continuous, and it moves at the speed of your AI." "Apply any control to any AI system." The Akka mark and the contact line. | Apply any control to any AI system. |

The parts total 3:48.

**Picture.** Drawn throughout on the bulb plain of the every-idea film, in the Optimize commercial's style, with no
console screens. A bulb is a system in production. Three sources (regulations and frameworks, policies, threats) feed a
sheet beside it, and each control is a row in the sheet, marked with its kind. A risk officer's mark writes a
requirement, and the row fills as AI builds and tests it. Staging is a second, dimmer bulb, where attacks strike and are
turned away. In production the bulb is ringed by the parties it exchanges with (users, overseers, tools, models, memory,
agents), and every line between them passes through the control. In part 6, bulbs drawn in another colour stand for
AI not built on Akka: a gateway mark sits on the line to their model, a stream of log lines runs from an agent into an
evaluation, and a guardrail mark is fitted to another agent. A version label on a rail marks the controls in force.

**To confirm before the script.** The testing-gate and human-oversight controls in the example (red-team tests before
release, a credit officer above a loan limit) are illustrations chosen for the film, as is the model risk policy as
their source. The gateway, log evaluation and SDK guardrail capabilities are as Tyler described them on 2026-12-05.
