# UX principles for watching a long migration

## Summary

A migration runs for weeks or months. Most of the time nobody is acting on it. A person checks in, sees whether anything needs them, and leaves. The view has to answer three questions in seconds: is it moving, is anything wrong, does a person need to do something. Everything else is one click deeper.

Robert's two documents (lightbend/kalix-console PR #2105) set the criteria for a console that stays usable at month four. This file builds on them. Two of his points are the basis for the rules below: a summary row must replace a flood of per-item signals, and a failing exit condition must count as needing attention. The new point here is the monitoring side. Bainbridge's work and the alarm standards both say that a watched automated process fails when the watcher is asked to read too much, and when an alarm carries no action.

Colour should be rare. In process control, colour is reserved for abnormal states, and every state has a text name. A status word has to mean what it says, because the people reading it will act on it.

Progress is the most misleading element in a migration view. A percentage over units of unequal size (routes, entities, traffic) suggests precision that is not there. A range for the finish date is more honest than one date. A percentage should appear only when each unit counts the same.

Readiness is a checklist with a verdict. A "not ready" answer has to name each blocking item and say what would clear it, because a bare red verdict produces no action.

Unknown is not zero and not healthy. A capability with no data must say so in words.

The plan and the actual belong on one view, so the watcher reads deviation without switching screens.

One view can serve the operator and the executive if the top shows a sentence and one number and the detail is one step down. Two products would double the surface that must stay correct.

The design rules are at the end. The first screen gets one status sentence, one number, and at most three items that need a person.

## 1. Overview first, zoom and filter, details on demand

**Principle.** Shneiderman's mantra is "overview first, zoom and filter, then details on demand." The 1996 paper also defines seven tasks (overview, zoom, filter, details-on-demand, relate, history, extract) and treats the mantra as a starting point rather than a complete method. (Source read as abstract and catalogue record; full text not opened.)

**Evidence.** Robert's review shows that the Design page enumerates everything and has no filter on most grids. That fails the overview step at scale. Nielsen's progressive disclosure (NN/g) defers advanced or rarely used features to a secondary screen. It names two requirements: the split between primary and secondary items must put the frequent items up front, and the path to the secondary level must be obvious, with a label that says what lies beyond it. The benefits it lists are learnability, efficiency, and fewer errors.

**Applied to a migration.** The first screen is the overview. It shows each migration's state as counts and a sentence, not a list of every capability. Opening a capability is the zoom. Filtering by state ("needs a person", "moving", "waiting") is the filter. The detail for one capability (its stage, evidence, history) is one step below.

**Rules out.** A first screen that lists every capability. Overview tiles that cannot be filtered. Detail that needs a second product or a separate page with no way back.

## 2. Information scent

**Principle.** Users follow labels that predict what lies behind them (Pirolli and Card, information foraging, 1999). Robert's evaluation applies this: "How it is built" has weak scent for a lookup, while object names have strong scent. (Pirolli and Card cited through Robert's document; the 1999 paper not opened.)

**Applied.** Name a capability and its stage by the thing a person would look for: the capability's name and the stage's name ("traffic shifted to new system: 10%"). Do not name a section by its story.

**Rules out.** Group labels that describe a narrative ("Journey", "Progress story") in place of the object being watched.

## 3. Situation awareness: perception, comprehension, projection

**Principle.** Endsley (1995, Human Factors 37, pp. 32-64) defines three levels. Level 1 is perceiving the status and dynamics of the elements. Level 2 is comprehending what they mean for the goal. Level 3 is projecting how they will change. Each level depends on the one below: a misread state produces a wrong understanding, which produces a wrong projection. (Verified through secondary sources; the journal page returned 403.)

**Applied.** A watcher needs the three levels in this order on the first screen:
1. Perception: each capability's current stage.
2. Comprehension: what the stage means for the migration ("old system still serves 90% of traffic").
3. Projection: when the next decision falls due, and what it depends on ("cutover waits on the data check due Friday").

Projection is the level most often missing. A watcher who cannot project cannot decide whether to intervene now or later.

**Rules out.** A screen that shows level 1 only (a grid of coloured stages with no sentence). A projection shown as a single hard date with no reason.

## 4. Ironies of automation and when to intervene

**Principle.** Bainbridge (1983, Automatica 19(6), pp. 775-779) argues that automating most of the work leaves the human with the monitoring and the rare takeovers. Monitoring is tiring and done poorly. The human gets little practice at the manual work needed in a takeover, so training matters more, not less. (Argument stated through a secondary summary; the PDF text was not readable in the fetch. Quotes should be taken from the paper before use.)

**Evidence for the design.** Robert's point 2 says the same thing in this product's terms: a generated system is verified by a person, and the console must make verification cheap, with links from each capability to the spec, tests and changes behind it.

**Applied.** The watcher's job is to spot the unexpected and to intervene when a rule says to. The console should state, per capability, the intervention rule in plain words before the person needs it: "A person decides before traffic moves past 25%." It should show the evidence the person needs to decide: parity results, error counts, the last change. It should not ask the person to watch the numbers continuously. The default state is "nothing needs you", and the console says so.

**Rules out.** Asking a person to watch a live graph as the main activity. Automatic progression with no statement of when a person must confirm. Intervention controls with no evidence beside them.

## 5. Glanceability, calm technology, and alert fatigue

**Principle.** Amber Case's calm technology principles (calmtech.com) include: technology should require the smallest possible amount of attention; it should inform and create calm; it should use the periphery; it can communicate without speaking; it should work even when it fails; and the right amount of technology is the minimum needed to solve the problem. (Read from calmtech.com.)

ISA-18.2, with its basis in EEMUA 191, defines an alarm as an indication that needs a timely operator response. It requires a defined operator response for each alarm, and it asks whether an alarm is unique. EEMUA 191 gives an ideal of no more than about one alarm per operator per ten minutes. (Read through secondary summaries: exida, Siemens and ABB white papers. The standards themselves are paid documents and were not opened.)

Robert's point 4 applies this directly: failing exit conditions count as needing attention, and the status bar should show them.

**Applied.** Each "needs you" item must carry its action. A signal with no action is not an alarm and is not shown as one. Repeats of one condition are folded into one row with a count and the oldest age, as Robert found in Now's aggregation. The default is quiet. A person who gets a "needs you" item should be able to act on it in the same place.

**Rules out.** One notification per capability per check. Alarms that say "something changed" without saying what to do. Signals without an age, since an old unanswered signal is the most important kind.

## 6. High-performance HMI: grey by default, colour for abnormal

**Principle.** High-performance process displays use grey graphics and reserve colour for alarms and abnormal states. Vendor sources (ABB, Inductive Automation) report that this improves detection of abnormal situations. ABB reports a success-rate rise from 70% to 96% in handling abnormal situations. These are vendor figures and are not independently verified here. Inductive Automation advises not to colour equipment in a fault state (since it may run while faulted) and to put the indicator beside it. It also advises pairing colour with text and shape for colour-blind viewers. (Read from vendor documentation. The ISA-101 standard was not opened.)

**Applied.** Stages are grey text. Only a capability that needs a person, or is failing, gets colour, and it also gets a word. The migration's overall state is a sentence with no colour.

**Rules out.** Colour for progress ("green is good"). Colour used as the only signal. Coloured borders or bars on cards (already forbidden in Tyler's slide rules, and the same reason applies here: colour should not decorate).

## 7. Status vocabularies and colour

**Principle.** The sources read agree on these points.
- Name states by what they mean, not by a judgement that will change. GOV.UK's tag guidance asks for adjectives, not verbs, because a verb suggests clicking does something. It advises starting with the fewest statuses that might work. (design-system.service.gov.uk/components/tag/)
- Do not rely on colour alone. GOV.UK cites WCAG 2.2 success criterion 1.4.1. Atlassian says the same and advises pairing colour with a clear label, and using semantic colours only where the colour carries shared meaning. (Atlassian lozenge usage page; GOV.UK tag page.)
- Keep one colour per meaning across the page. GOV.UK advises the same colour for the same tag wherever it appears.
- Status tags are not interactive. GOV.UK says a non-clickable tag must not look like a button. Atlassian says a lozenge is non-interactive and that a dropdown trigger is the control.
- IBM Carbon says to use strong contrast for selected states and to keep titles short; its tag page does not define status meanings. (carbondesignsystem.com/components/tag/usage/)
- GitHub Primer: the page read did not contain label guidance. Not verified.

**Applied.** Use a small fixed vocabulary of state names with one meaning each. A proposed set, to be checked against the stages in the migration study: "Not started", "Moving", "Holding" (paused on purpose), "Needs you", "Blocked" (waiting on something outside the migration), "Done", "Rolled back". Each name is an adjective or a noun phrase. No state is named by colour. Colour is one channel and never the only one.

Note on "Needs you": it is the one state a person must act on. Robert's Now view already uses the phrase "Needs attention" for aggregated items. The migration view should use the same word for the same meaning, and not introduce a second term.

**Rules out.** States named with verbs ("Shift", "Cut over") on a status tag. Green/amber/red as the only encoding. A state that is one word for an internal machine name rather than a meaning.

## 8. Progress and time

**Principle.**
- Percent-done indicators suit actions of ten seconds or more, and they show time remaining. Looped indicators suit short waits. Exact estimates lose credibility when they prove wrong, so a general estimate is better. (NN/g, "Progress indicators", read directly.)
- Myers (CHI 1985) found that users preferred a percent-done bar over none, and that accuracy mattered less to them than having a bar at all. The point is that a bar reduces anxiety, not that it must be accurate. This reading carries a risk: an inaccurate bar is still a misleading bar, so accuracy still matters for decisions. (Myers paper read through summaries and a CMU PDF link; full text not opened.)
- Burn-up shows completed work against total scope, so scope changes show up in it. Burn-down shows work left, so scope changes look like lost productivity. Sources favour burn-up when requirements change, and say teams can use both. (Agile sources read via search results only; these are secondary and should be treated as weak evidence.)
- Tufte's sparkline is a small, word-sized graphic that can sit in a sentence, table or headline. (From Tufte's site, read via search result.) Small multiples are sets of the same chart at one scale, so readers compare them at a glance. The small-multiples section of *The Visual Display of Quantitative Information* was not located.

**When a percentage misleads.** A percentage is honest only when its units are equal. Routes differ in size, and so do entities, traffic volume and data volume. A capability that is 90% of routes but 10% of traffic is not "90% done" in any useful sense. So the migration view should name the unit ("routes moved", "traffic on the new system") and never add units together into one overall percentage without saying so.

**Applied.**
- Show the migration's progress as a count of capabilities in each stage, plus one traffic share that is weighted by traffic and labelled as such.
- Show the finish date as a range with its reason ("Jan to Mar; depends on the data check in Feb"), never a single date.
- Burn-up is the honest chart when scope changes. Use it on the detail page, not the first screen.
- A sparkline is acceptable beside a count to show direction ("traffic on new system, last 4 weeks"). Keep it to one per number.

**Rules out.** A single overall percentage built from unlike units. A single finish date. An estimate with no reason beside it. A burn-down chart that hides scope growth.

## 9. Go/no-go and readiness

**Principle.** Gawande (*The Checklist Manifesto*, 2009) distinguishes a READ-DO checklist (read each item and do it) from a DO-CONFIRM checklist (work from memory, then confirm each item). A checklist is effective when it is short and each item is checkable. (Read from secondary summaries: Shortform, SafetyCulture; the book text was not opened.) The NASA launch go/no-go poll was not verified; the search returned nothing on it. Treat any claim about it as unverified.

**Applied.** A readiness view is a list of named conditions, each with a yes/no answer and a reason. For a "not ready" verdict it names each blocking condition and says what would clear it. The verdict is one sentence derived from the list ("Not ready: traffic shift waits on a parity check that has not run"). No separate "readiness score". The list must also show what is ready, so a person sees the state of the whole.

Robert's point 2 about verifying generated output applies here as well: each condition should link to the evidence that answers it.

**Rules out.** A bare red verdict. A readiness percentage. A checklist with conditions that cannot be checked. Conditions that have no reason shown.

## 10. Plan views: timelines, stage lanes, lists

**Principle.** Stage lanes show the state of each capability in each stage. Timelines show dates. Lists show items in a sortable order. For a migration with dependencies, timelines force the reader to infer order and waiting, and Gantt charts show dependencies poorly once they multiply. The sources read here are mostly vendor and tool documentation, so they are not weighted heavily.

**Applied.** The primary plan view is a stage lane: one row per capability, one column per stage, a mark in the column the capability has reached. A "waits on" line under a row names the blocking item. The plan (what was intended) and the actual (what happened) sit on the same row: a planned date with a grey tick, the actual date with a solid mark, and a flag only when the two differ by more than the agreed margin. Dependencies appear as text ("waits on X"), not as arrows.

**Rules out.** A Gantt chart for the primary view. A separate plan page and actual page. Arrows that cross the view.

## 11. Audience: one view for the operator and the executive

**Principle.** Robert's point 2 about structure applies: a tour and a reference have different jobs. The executive question "how is it going" and the operator question "what is blocked" differ in depth, not in data. Layering one view (a summary line and one number, then the detail) serves both without two products. The "one number" pattern is common, and it fails when the number hides a state that needs a person. Robert's point 4 is the example: a single status bar can hide failing conditions.

**Applied.** The top of the view carries one sentence and one number, and the sentence must not hide an item that needs a person. The number is the count of capabilities that need a person, or a traffic share with its unit. The executive reads the top. The operator goes one step down to the lanes.

**Rules out.** A single composite score. A summary that omits "needs you". Two products (one for executives, one for operators) built from the same data.

## 12. Empty, loading, failed and unknown states

**Principle.** Unknown is not zero and not healthy. A state with no data must say why it has no data. This follows from Robert's point 4 (a failing condition must not disappear) and from the Endsley perception level: a missing reading is a gap in perception, and the view must show the gap.

**Applied.**
- Empty (no migration started): say so in words, and state what starts it.
- Loading: an indeterminate indicator with a text reason, and never a zero.
- Failed: name the failing item and the last good reading with its time.
- Unknown (the watcher cannot read a capability's state): show "No reading since <time>", in grey, and count it as needing a person after a set interval.

**Rules out.** Showing unknown as 0%, "healthy", or a blank cell. A failed read that looks like a normal reading. A spinner that never ends.

## Anti-patterns to avoid

1. **A single overall percentage across unlike units.** Routes, entities and traffic are not the same size. (Source: unit-size argument in section 8; Agile burn-up sources for scope change.)
2. **Colour as the only status channel.** WCAG 2.2 criterion 1.4.1 (cited by GOV.UK). Atlassian and Carbon both pair colour with text.
3. **Traffic-light status with no words.** Vendor HMI guidance reserves colour for abnormal states and pairs it with text. (ABB; Inductive Automation.)
4. **Alarms with no action.** ISA-18.2 and EEMUA 191: a signal that needs no response is not an alarm. (exida, ABB summaries.)
5. **A single finish date.** NN/g: exact estimates lose credibility when they prove wrong. (NN/g progress indicators.)
6. **Unknown shown as healthy or zero.** Endsley's perception level: a gap must be visible. (Endsley 1995, via secondary sources.)
7. **Enumerating every item on the first screen.** Shneiderman's overview must aggregate at scale. (Shneiderman 1996; Robert, point 5.)
8. **A narrative label where a noun belongs.** Pirolli and Card's information scent. (Robert's "How it is built" finding.)
9. **Explanation the expert must read past.** Expertise reversal and progressive disclosure. (NN/g; Robert's section on the tour.)
10. **Verb-named status tags.** GOV.UK: verbs suggest that clicking does something.
11. **A bare red readiness verdict.** Gawande's checklist logic: a check is useful when it names what to do. (Gawande, via secondary summaries.)
12. **Gantt dependencies drawn as arrows.** Stage lanes with "waits on" text. (Tool and vendor documentation; weak evidence.)
13. **Quietly changing the view.** Adaptive layouts that rearrange themselves break spatial memory. (Findlater and McGrenere, CHI 2004, cited by Robert; not opened here.)
14. **Colour as decoration.** Coloured borders and bars on status cards (also banned in Tyler's slide rules).

## Draft simplicity budget: the Ship station's migration view, first screen

The first screen may hold no more than this:

- **One status sentence**, at most 20 words, that names the overall state and the next decision. Example: "Moving: 4 of 9 capabilities on the new system. One needs you before Friday."
- **One number**, with its unit. Default: capabilities that need a person (for example "1 needs you"). Traffic share appears only beside its unit ("18% of traffic on the new system").
- **At most three items that need a person**, each as one line: the capability name, the state word, and the action required. Items beyond three appear as "and N more", linked to the filtered list.
- **Zero or more "waiting on" lines** only for blocked items, and only if there are no more than three.
- **Nothing else.** No progress percentage. No chart. No colour beyond the state word on the items that need a person.

Justification:
- The three-item limit follows the alarm standards. An operator can attend to a small number of simultaneous alarms, and EEMUA 191's ideal of about one alarm per ten minutes sets the scale. A migration check-in is a daily or weekly event, so three items at a time is a practical ceiling. (Derived from ISA-18.2 and EEMUA 191 as summarised; the figure three is a design choice, not a standard.)
- One sentence and one number follow Endsley's comprehension and projection levels. They give the reader the meaning and the next decision without the grid.
- One number with a unit avoids the composite score that hides a failing item.
- Nothing beyond these items follows the calm technology rule of the smallest amount of attention.

This budget is a draft for Tyler to test with the mocked migration data. It has not been tested with users.

## Design implications

1. The first screen is an overview with one status sentence, one number with a unit, and at most three items that need a person. Everything else is one step down. (Sections 1, 5, 11; Shneiderman; Nielsen progressive disclosure.)
2. Each "needs you" item carries its action in words. An item with no action is not shown as needing a person. (Section 5; ISA-18.2 and EEMUA 191.)
3. Repeated signals for one condition fold into one row with a count and the age of the oldest. The age always shows. (Section 5; Robert's Now aggregation.)
4. Failing items count as needing a person. A composite status that omits them is not allowed. (Section 11; Robert, point 4.)
5. Colour marks only states that need a person or have failed. Every colour has a word beside it. The overall sentence has no colour. (Section 6; GOV.UK; Atlassian; Carbon.)
6. States are a fixed small vocabulary named by meaning, one per state. The proposed set is "Not started", "Moving", "Holding", "Needs you", "Blocked", "Done", "Rolled back". The names are checked against the stages in the migration study before use. (Section 7; GOV.UK adjectives rule.)
7. The migration's progress is a count per stage, plus a traffic share labelled with its weight. No overall percentage across unlike units. (Section 8; the unit-size argument.)
8. Finish dates are ranges with the reason beside them. (Section 8; NN/g estimate guidance.)
9. The readiness view lists named conditions, each with its evidence and a reason. A "not ready" verdict names each blocking condition and what would clear it. (Section 9; Gawande.)
10. The primary plan view is a stage lane with a "waits on" line per blocked row. The plan date and the actual date share the row. Dependencies are text, not arrows. (Section 10.)
11. One view serves the operator and the executive. The top carries the sentence and the number. The detail is one step down, not a separate product. (Section 11; Robert's tour-versus-reference finding.)
12. Unknown renders as "No reading since <time>" in grey and counts as needing a person after a set interval. It never renders as zero or healthy. (Section 12; Endsley perception.)
13. The default state is "nothing needs you", and the view says so in words. (Section 4; Bainbridge's monitoring problem.)
14. Every capability links to the evidence behind its state (parity results, errors, last change). This is the verification path Robert's point 2 calls for. (Section 4; Bainbridge.)
15. The intervention rule for each capability is stated in plain words before a person needs it ("A person decides before traffic passes 25%"). (Section 4.)
16. Layout is stable. A capability added to the list does not move the others. Sorting and filtering are the user's choice. (Robert, point 13 on deep links; Findlater and McGrenere cited by Robert.)
17. Any figure shown (a percentage, a sparkline, a count) carries its unit and its time window. (Section 8; Tufte's word-sized principle.)

## Sources

Read directly (fetched or search-result text):
- https://www.nngroup.com/articles/progress-indicators/ : percent-done versus looped indicators, time estimate guidance, the 10-second threshold, and the warning about exact estimates. Fetched.
- https://www.nngroup.com/articles/progressive-disclosure/ : definition, the two design requirements, stated benefits. Fetched.
- https://design-system.service.gov.uk/components/tag/ : status naming by adjective, fewest statuses, non-interactive tags, colour not alone (WCAG 2.2 1.4.1), consistent colour. Fetched.
- https://carbondesignsystem.com/components/tag/usage/ : colour categories, concise titles, keyboard behaviour. Does not define status meanings. Fetched.
- https://atlassian.design/components/lozenge/usage : lozenge versus tag versus badge, sentence case, semantic colour use, colour not alone. Fetched.
- https://www.calmtech.com/ : Amber Case's eight calm technology principles, credited to her. Fetched.
- Shneiderman, "The Eyes Have It: A Task by Data Type Taxonomy for Information Visualizations," IEEE Symposium on Visual Languages, 1996, pp. 336-343. Abstract and catalogue record only (via search). Full text: https://sci.utah.edu/~kpotter/Library/Papers/shneiderman:1996:TEHI/index.html (not opened).
- Bainbridge, "Ironies of Automation," Automatica 19(6), 1983, pp. 775-779. Argument read through a secondary summary (Wikipedia, Acolyer). The PDF at https://gwern.net/doc/sociology/technology/1983-bainbridge.pdf was saved but its text was not readable in the fetch. Quotes need the paper.
- Endsley, "Toward a Theory of Situation Awareness in Dynamic Systems," Human Factors 37(1), 1995, pp. 32-64, DOI 10.1518/001872095779049543. Three-level model read through secondary sources; the journal page returned HTTP 403.
- Myers, "The importance of percent-done progress indicators for computer-human interfaces," CHI 1985. Read through summaries and a CMU link (https://www.cs.cmu.edu/~bam/papers/percentdoneCHI85.pdf was not opened).
- Robert's documents, lightbend/kalix-console PR #2105, read via `gh pr diff 2105 -R lightbend/kalix-console`: docs/research/specify-ux-scaling-evaluation.md and docs/research/ux-that-scales-with-expertise-and-time.md. Used as the criteria base.
- Tufte's definition of the sparkline: https://www.edwardtufte.com/notebook/sparkline-theory-and-practice-edward-tufte/ (read through a search result).

Read through secondary sources only (treat as unverified against the primary text):
- Gawande, *The Checklist Manifesto*, 2009: READ-DO and DO-CONFIRM distinction, via Shortform and SafetyCulture summaries.
- ISA-18.2 and EEMUA 191: alarm definition, operator-response requirement, the one-alarm-per-ten-minutes figure, via exida, Siemens and ABB white papers. The standards were not opened.
- High-performance HMI: colour reserved for abnormal states, colour-blind pairing, the ABB success-rate figures (vendor-reported), via ABB and Inductive Automation documentation.
- Burn-up versus burn-down: Agile vendor pages (ClickUp, Lucidchart, Miro and others) via search. Weak evidence.
- Calm technology is cited via calmtech.com, not Weiser and Brown's 1996 paper, which was not opened.
- Pirolli and Card, "Information Foraging," *Psychological Review*, 1999: cited through Robert's document only.
- Findlater and McGrenere, CHI 2004: cited through Robert's document only.

Not verified (searched; no usable primary text found):
- NASA launch go/no-go poll: no source found.
- IBM Carbon status meanings: Carbon's tag page does not define them. Carbon's status indicator page was not fetched.
- GitHub Primer labels: the page fetched was the homepage. The Primer product labels page was not located.
- Tufte's small multiples as a defined term in *The Visual Display of Quantitative Information*: not located.
- Nielsen Norman progress guidance on Myers 1985: the NN/g article does not cite Myers.
- Amber Case's principles beyond calmtech.com: not checked against her book.
