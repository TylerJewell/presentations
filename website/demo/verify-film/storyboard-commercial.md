# Every AI control: storyboard for the Akka Verify commercial

Written on 2026-12-05 from `narrative.md`, which Tyler approved the same day. Nothing is built, voiced or rendered.
The film is a narrated commercial of about three and a half minutes for a chief executive and a board, in the form
of the Optimize commercial (`../optimize-film/storyboard-commercial.md`) and on the plain of the every-idea film
(`../every-idea/storyboard-4min.md`). "Every AI control" is the narrative's working title. The facts come from
`narrative.md` and `research.md`. Every narration line is a draft and is Tyler's to reword.

The estimate is 34 beats, 433 spoken words and 3:27.

## The spine

**To govern an AI system, each identified risk needs a control, and Akka Verify enforces each control twice: with
tests and red-team attacks in staging, and inside the running system on the traffic the control governs.**

The every-idea film ends on a plain where every bulb is a system in production. This film opens on that plain and
asks what each system puts at risk. It follows one bank's lending system from its risks to five controls, one of
each kind. It shows each control described by a risk officer, built and tested by AI, attacked in staging and
enforced in production. Every interaction is traced from the user to each tool and model, and every result of a
control is kept as tamper-resistant evidence. It then shows the same controls on AI that was not built on Akka, and on the next version
of the lending system.

The film's one sentence, as spoken in beat 1.4: **Akka Verify turns each control your risk officers describe into
one that is tested before release, enforced inside every running AI system, and kept current as systems,
regulations, and threats change.** The spoken form is the narrative's sentence shortened by seven words.

## Who it is for, and what they ask

The film is addressed to the chief executive and the board, with the chief risk officer and the chief AI officer
who answer to them. The narrative gives their three questions. Each takeaway is the headline its part ends on.

| Who | What they ask | The takeaway that answers it |
|---|---|---|
| The chief executive and the board | Which risks does each AI system carry? | Every identified risk is governed by a control. |
| The chief risk officer and the chief AI officer | How is each risk governed? | Risk officers have five kinds of control. Every control is tested before release. Every control is enforced inside the running system. Every control applies to the AI you already run. |
| The chief executive and the board | Does governance keep pace with how fast the AI systems change? | Every change to the system, a regulation or a threat is reviewed automatically. |

The film speaks the third question in beat 1.3, as the board's. The first two questions are never spoken. A dashed
ring stands around every system until its controls are in force.

## The words the film uses

The film speaks of risk, controls and governance. It never says "rule" for a control, and it never says that a
person signs a version.

| The film says | Where the console and the walkthrough say |
|---|---|
| A risk the system carries | A risk answer, suggested from the code |
| A control | A control: one row of the controls board |
| A kind of control | A mechanism |
| A guardrail | A guardrail |
| A sanitizer | A sanitizer |
| An evaluation | An eval |
| A testing gate | A gate |
| Human oversight | A human control, with its oversight pattern |
| Waits for a credit officer | A held event that is Waiting for an officer |
| Regulations and frameworks | The corpus |
| The controls in force | The signed version in force |
| Version one, version two | Signed versions on the rail, each superseding the one before |
| Every difference is listed | Two versions compared row by row |
| A check, recorded | A verdict |
| Held, on an attack that is turned away | The red-team verdict Held |
| A change is detected, and reviewed automatically | A trigger and a review cycle |
| Staging | The customer's staging environment |
| The Akka gateway | The gateway |

The film says "red-team" twice and "staging" once, and the picture of beat 4.3 shows what each means. The film names
Akka Specify once, in beat 4.2, as the means by which AI creates, validates and tests a control. The film names the
Akka Agentic AI Platform once, in beat 5.1.

## How the film divides

| Part | What it says | Where the camera is | Narrative target | Estimate |
|---|---|---|---|---|
| The question | Every AI system carries risk, a committee reviews on a schedule, and the board asks how governance keeps pace | The wide plain | 0:20 | 30.5 s |
| A control for every risk | AI identifies the lending system's risks, and each risk takes a control from one of three sources | Down at the lending system, the sheet on the right | 0:25 | 20.5 s |
| Five kinds of control | The five kinds, each named once on the lending system | The same frame | 0:30 | 31 s |
| Described, built and tested | A risk officer describes, AI creates, validates and tests, and staging is attacked | The same frame, then the lending system centred with staging in front of it | 0:30 | 22 s |
| Enforced in production | The controls stand on the traffic between the system and each party; every interaction is traced, and every result is kept as evidence | Forward to the production bulb, centred | 0:30 | 57 s |
| The AI you already run | The gateway, evaluation from logs, and guardrails through the Akka SDK | Up to the wide plain | 0:30 | 26 s |
| A change arrives | A change is detected, the differences are listed, and version two goes into force | The wide plain | 0:20 | 19 s |
| The close | Every system carries its own controls, the recap, the mark and the contact line | The wide plain, from higher up | 0:20 | 24 s |

The parts total 235 seconds, which is 3:55. That includes beat 4.5 (5 seconds) and beats 5.7 to 5.9 (23 seconds),
both added on 2026-12-05. A beat's estimate is its words at 2.5 a second plus 0.9 seconds, the
figure the Optimize commercial's recording gives. Beats 4.3, 5.6, 6.3, 6.4, 8.3 and 8.4 each have half a second to a
second more for the picture. The first part runs ten seconds over its target because the film's one sentence
takes 13.5 seconds to say. Parts 4 and 6 run under their targets.

## The example

The system is Loan origination, the lending system of the every-idea film and the Optimize commercial. The film
names no bank. The sheet on screen carries the five controls of the narrative, one of each kind. The row sentences
are short forms of the narrative's controls, cut to fit two lines at 26 px.

| Risk label on the sheet | Kind | Control sentence on the sheet | Source label |
|---|---|---|---|
| Hidden instructions | Guardrail | Hidden instructions cannot change a credit decision. | Threat landscape |
| Personal details in logs | Sanitizer | No personal details are written to a log. | Privacy policy |
| Declines without reasons | Evaluation | Every decline gives the specific reasons. | Equal Credit Opportunity Act |
| Untested releases | Testing gate | No release ships until red-team tests pass. | Model risk policy |
| Large loans without review | Human oversight | A loan above the limit waits for a credit officer. | Lending policy |

The five rows are examples. The film gives no count of the lending system's risks or controls.

## What the picture means

The marks of the every-idea film and the Optimize commercial keep their meaning. A yellow bulb is a system in
production. A white bulb is a system that was not built on Akka, as in the every-idea film. A point of light on a
line is one exchange. A person mark is a person. A tick is a check that passed.

| Mark | Meaning |
|---|---|
| A dashed white ring on the ground around a bulb | Risk the system carries that no control in force governs |
| A solid yellow ring on the ground around a bulb | The controls in force on that system |
| An outline bulb | The same system in staging |
| The sheet | The system's risks, each with its control and the source of that control |
| A bar, a funnel, a gauge, a gate and a person mark | The five kinds of control: guardrail, sanitizer, evaluation, testing gate and human oversight |
| A line from a bulb to a named node | The traffic between the system and that party |
| A red-orange light | An attack, or an instruction hidden in a document |
| The rail across the foot of the frame | Time: the changes to a system, and what governance did at each |
| A white light on the rail | One change to the system |
| A yellow node on the rail | A version of the controls in force |
| A short bar above the rail | One recorded check |
| A yellow upright hairline across a line of traffic | The Akka gateway |

Every line of traffic leaves the bulb and crosses the ring, so a control on the ring stands on the traffic it
governs. The plain opens with every ring dashed and closes with every ring solid.

## The look

The look rules of the every-idea film hold: pure black, one yellow `#FFCE4A`, Instrument Sans throughout, the 48 px
yellow dot grid as the ground, sharp marks at full colour, hairlines for light, and no glow, haze, blur or grain.
Brightness is shown by size. One headline stands at a time in the black above the horizon.

- **What the product does is drawn.** No console screenshot appears. The sheet, the ring and the rail stand for
  the controls board, the enforcement points and the rail of signed versions.
- **One idea per frame.** The subject of the spoken sentence is drawn in white `#F1F1F1` or yellow at full size.
  Everything else steps back to `#A6A6A6` hairlines.
- **Yellow never dims.** A yellow mark that steps back is drawn smaller or as an outline. Yellow at low opacity on
  black turns brown.
- **Yellow means in force.** A control mark is a white outline while it is described, built and tested. It fills
  yellow when it is in force. The ring, the version node and the gateway hairline are yellow for the same reason.
- **Status colours carry status only.** Red-orange `#FF5400` marks an attack, a hidden instruction and the word
  "Stopped". Green `#72D35B` marks a tick and the word "Held". Cyan `#00DBDD` marks "Waiting", "Change detected"
  and "Changed".
- **Cards are black with a hairline border and even padding.** No card has a coloured bar or a one-sided border.
  No label has a rule beside it. No part carries a number on screen.
- **Sizes for 1920 by 1080.** A headline is 64 to 70 px on two lines. A control sentence on the sheet is 26 px. A
  capital label is 18 to 22 px with 0.14 em letter spacing. No text is smaller than 18 px. Content keeps 150 px
  gutters.
- **The camera changes scale three times.** It opens wide, comes down to the lending system for parts 2 to 5, rises
  to the wide plain for parts 6 and 7, and rises again for the close.
- **Motion is continuous and gentle.** The film uses the every-idea clock (`../every-idea/film/film.mjs`, `clock`,
  with `stretch: true`). The camera drifts forward at an even pace for the whole shot and sways eight units every
  twelve seconds. Every camera move starts inside one beat and ends inside a later one, so the camera is in motion
  across each beat boundary. A light travels at most 300 px a second, and a state dissolves in over 0.7 seconds.

## The stage

Every position is on the 1920 by 1080 frame. The horizon is at y 343 in every camera pose, so the sky keeps the
same room for type.

| Frame | Beats | What stands where |
|---|---|---|
| The wide plain | 1.1 to 1.4 | Six yellow systems carry their names. About one bulb in eight is white. The rail runs along the foot of the frame at y 990 from x 150 to x 1770 in beats 1.2 and 1.3. |
| The working frame | 2.1 to 4.2 | The lending system's bulb stands at x 430 with its base at y 860, about 180 px tall. The sheet stands on the right from x 760 to x 1770 and from y 476 to y 1004. A strip above the sheet, from y 356 to y 456, holds the three sources and later the risk officer's words. |
| The centred frame | 4.3 to 5.6 | The lending system's line runs up the middle of the frame at x 960. In beats 4.3 and 4.4 the staging bulb stands in front with its base at y 800, and the production bulb stands behind it with its base at y 520. From beat 5.1 the production bulb is at the centre with its base at y 690. The rail returns at y 990. |
| The wide plain with a card | 6.1 to 7.3 | The camera is back at the height of the opening. One card stands on the right from x 980 to x 1770 and from y 392 to y 900. A hairline leader joins the card to the bulb it describes. The rail stays. |
| The high plain | 8.1 to 8.4 | The camera is higher than at the opening. The rail stays until beat 8.2. The mark and the closing lines stand in the sky. |

The camera makes five moves. Each one is eased with a smoothstep and spans a beat boundary.

| Move | From | To |
|---|---|---|
| Down to the lending system | 0:17 | 0:33 |
| Sideways, until the lending system's line is at the centre | 1:30 | 1:38 |
| Forward along the line, from staging to production | 1:41 | 1:50 |
| Up to the wide plain | 2:43 | 2:52 |
| Up to the high plain | 3:01 | 3:09 |

Bulbs within four grid cells of the lending system are drawn as points while the camera is down, so the ring, the
lines and the staging bulb stand on clear ground.

## Designs for the new pictures

### The sheet and its three sources

The sheet is a drawn risk register, the document a board already reads. It is one black card with a hairline
border, 1010 px wide, with a header row 48 px high and five rows 96 px high. Hairlines divide the rows.

| Column | Width | Content |
|---|---|---|
| Risk | 200 px | An open white circle of radius 7, and the risk label at 22 px in `#CFCFCF` |
| Control | 470 px | The kind mark in a 48 px box, the kind in capitals at 18 px, and the control sentence at 26 px on up to two lines |
| Source | 300 px | The source in capitals at 18 px in `#A6A6A6`, on up to two lines |
| Created, Validated, Tested | 100 px each | One open dot in each column, under the capital label "Akka Specify". In beat 4.2 the three columns take the place of the Source column, and the sheet keeps its size. |

The strip above the sheet holds the three sources as three hairline tiles, each 320 px wide and 100 px high.

| Tile | Glyph | Text |
|---|---|---|
| Regulations and frameworks | A stack of three sheets drawn in hairlines | The figure 241 at 56 px, built by a count from 0 as the figure is spoken |
| The bank's own policies | One sheet with two text strokes | The label only |
| The threat landscape | Three red-orange points | The label only |

A hairline runs from each tile down to the Source cell of every row it feeds. The regulations tile feeds the
evaluation row. The policies tile feeds the sanitizer, testing gate and human oversight rows. The threat tile feeds
the guardrail row. A row's control sentence fills when its hairline arrives. The lit row is white, and every other
row steps back to `#A6A6A6`.

### The five kinds of control

Each kind is one mark with its own silhouette, drawn with a 1.75 px stroke in a 48 px box. A viewer tells the five
apart by outline alone, at the size of a sheet row and on the ring.

| Kind | Silhouette | Geometry in the 48 px box | The gesture that shows what it does |
|---|---|---|---|
| Guardrail | A rectangle | An upright bar 10 px wide and 40 px high with 2 px corners. The path crosses it at mid-height. | A white light passes through the bar. A red-orange light stops at the bar and goes out. |
| Sanitizer | A triangle | A funnel on its side: 40 px high where traffic enters, 12 px high where it leaves, 30 px long. The path runs through it. | Three dots enter, one of them hollow. Two dots leave. |
| Evaluation | A half circle | A gauge: a half circle of radius 20 on a flat base, a tick at two thirds of the arc, and a needle from the centre of the base. | A light passes under the gauge. The needle rises and settles past the tick. |
| Testing gate | An L that opens | A post 6 px wide and 36 px high, with an arm 36 px long hinged at its top. The arm is level when closed and raised 55 degrees when open. | A light waits at the level arm. Ticks land under the arm. The arm lifts and the light passes. |
| Human oversight | A head and shoulders | The person mark of the two earlier films: a head of radius 9 over a shoulder arc 36 px wide. | A light waits at the mark and turns cyan. The mark takes a tick, and the light moves on. |

A mark has two states. It is a white outline until its control is in force, and it is filled yellow from then on.
In part 3 each mark is also drawn once at three times its size, in the left of the working frame above the bulb, on
a short horizontal path from x 170 to x 690 at y 500. The large mark makes its gesture once and leaves as the next
one draws.

### The risk officer's words, and the row that fills

In beat 4.1 the source strip gives its place to one card of the same size. A person mark stands at the left of
the card under the capital label "Risk officer". The officer's words type in at 26 px on two lines at 14 characters
a second: "Stop any instruction hidden in an uploaded document from changing a credit decision." A hairline then
runs from the card to the guardrail row.

In beat 4.2 the source labels dissolve out, and the capital label "Akka Specify" rises over three columns in their
place: Created, Validated and Tested. In the guardrail row the three open dots fill white in turn, 0.9 seconds apart. The other
four rows then fill the same way, each starting 0.5 seconds after the row above it. No dot is yellow, because no
control is in force yet.

### Staging

Staging is the same system as an outline bulb: a bulb drawn in a white hairline with no fill. Yellow is never
dimmed, so the outline is what makes the staging bulb the fainter of the two. The staging bulb stands on the
lending system's own line, in front of the production bulb, so a release travels away from the camera to reach
production.

A dashed white ring lies on the ground around the staging bulb, 800 px wide and 220 px high on screen. The four
ring marks stand on it as white outlines: the evaluation at the left end, the human oversight mark at the
back left, the guardrail at the back right, and the sanitizer at the front. The testing gate stands on the rail.

An attack is a red-orange light that travels over the ground toward one mark. At the ring its path bends along
the ring for 60 px and ends, and the mark takes a green tick. The four attacks arrive 1.2 seconds apart, starting
with the guardrail. The first carries the word "Held" in green capitals. Each attack arrives along the direction
that a line of production traffic takes in part 5.

On the rail a white light, the release, waits at the testing gate with the arm level. One green tick lands under
the arm for each attack that is turned away. The arm lifts in beat 4.4.

### Production

The production bulb stands at the centre of the frame. Two rings lie on the ground around it, both centred on
(960, 690).

| Ring | Size on screen | What it is |
|---|---|---|
| The control ring | 600 px wide, 192 px high | Dashed white until beat 5.1, then solid yellow |
| The ring of parties | 1280 px wide, 410 px high | Not drawn. Six nodes stand on it. |

A party is a hollow white circle of radius 14 with a capital label beside it. A line runs from the bulb to each
party and crosses the control ring. Angles are measured clockwise on screen from the right.

| Party | Angle | What stands where its line crosses the control ring |
|---|---|---|
| Models | 0° | A yellow dot of radius 5 |
| Memory | 50° | A yellow dot of radius 5 |
| Other agents | 130° | A yellow dot of radius 5 |
| Users | 180° | The evaluation mark |
| Overseers | 240° | The human oversight mark |
| Tools | 300° | The guardrail mark |

A seventh, shorter line runs straight down from the bulb to a node named "Log" at (960, 880). The sanitizer mark
stands where that line crosses the control ring. The Log line and its node appear in beat 5.4.

White lights travel both ways on every line at 240 px a second, and each one crosses the control ring. The lines
of the sentence being spoken are white, and the others step back to `#A6A6A6`.

### AI that was not built on Akka

A white bulb is a system that was not built on Akka. White bulbs stand among the yellow ones from the first frame
of the film. In part 6 three of them take a name and the capital tag "Built elsewhere": Document intake,
Collections and Wealth advice.

The card on the right holds one drawing at a time, and each drawing is joined to its bulb by a hairline leader.
The card keeps its place and size.

| Beat | Drawing in the card | What moves |
|---|---|---|
| 6.2 | A white bulb named Document intake at the left, a model named "Vendor model" at the right, and one line between them. A yellow upright hairline named "Akka gateway" crosses the line at its middle. A guardrail mark and a sanitizer mark stand on the gateway, filled yellow. | Lights run from the bulb to the model through the gateway. One red-orange light stops at the guardrail and takes the word "Stopped". |
| 6.3 | A white bulb named Collections at the left. A stream of log lines, drawn as short white bars of three lengths, runs to an evaluation gauge 160 px wide at the right. | The bars enter the gauge one after another. The needle rises and settles past the tick. The gauge fills yellow. |
| 6.4 | A white bulb named Wealth advice at the left, with one line to a party named "Tools" at the right. | A guardrail mark arrives on the line beside the bulb, under the capital label "Akka SDK", and fills yellow. A red-orange light from the right stops at it. |

When a drawing completes, its white bulb on the plain takes a solid yellow ring. The bulb stays white.

### The rail

The rail is a white hairline along the foot of the frame at y 990. Time runs from left to right. Labels stand
above it at y 950.

| On the rail | Drawn as | First seen |
|---|---|---|
| A committee review | Three person marks side by side, 60 px above the line | 1.2 |
| A change to a system | A white light of radius 5 on the line | 1.3 |
| The testing gate | The gate mark, standing on the line | 4.3 |
| A version of the controls in force | A yellow node of radius 9 on the line, with "Version 1" or "Version 2" above it | 5.1 |
| A version no longer in force | The same node as a yellow outline | 7.2 |
| A recorded check | A white bar 3 px wide and 16 px high above the line, at a pitch of 10 px | 5.6 |

In part 1 the rail belongs to no one system. Four committee reviews stand at even spacing, 400 px apart, and
changes fill the line between them. From beat 4.3 the rail carries the capital label "Loan origination" at its left
end. In beat 8.2 it carries no label, and every change that arrives takes a gate and a yellow node within the same
second.

### The closing plain

The camera is at its highest. A wave spreads over the ground from the lending system at an even 600 units a
second. Behind its front, every dashed ring is a solid yellow ring, on yellow bulbs and white bulbs alike. A ring is
drawn wherever a bulb is drawn, and a far system that is a point of light takes no ring. The nine named systems
carry their names, and each takes the capital tag "In force" as the front passes it. The AKKA mark and the closing
headline stand in the sky above the plain.

## Beats

Each beat carries one spoken sentence. The time is where the beat starts on the estimate, and the seconds are its
target length. The headline is the text in the sky. "Lit" names the subject of the sentence, which is drawn white
or yellow at full size while everything else steps back.

### The question

The film fades from black on the wide plain. Every bulb is lit, and about one in eight is white.

**1.1 · 0:00 · 6 s. "Every AI system you run in production carries regulatory, policy, and security risk."**
- Headline: "Every AI system carries regulatory, policy and security risk."
- On screen: the plain. Six yellow systems take their names, 0.25 seconds apart: Loan origination, Fraud
  monitoring, Claims processing, Service desk, Customer onboarding and Contract review.
- Moves: a hairline front crosses the ground from the nearest row to the horizon in 4 seconds. Behind the front,
  a dashed white ring draws around every bulb, yellow and white alike.
- Lit: the dashed rings.

**1.2 · 0:06 · 5 s. "Today a committee reviews each system on a fixed schedule."**
- Headline: "A committee reviews each system on a fixed schedule."
- On screen: the rail draws along the foot of the frame from left to right in 2 seconds. Four committee reviews
  stand on it 400 px apart, each drawn as three person marks. The first carries the capital label "Committee
  review".
- Moves: each review appears as the end of the line reaches it.
- Lit: the four reviews.

**1.3 · 0:11 · 8.5 s. "Every week brings new security issues and new model configurations to test, and the board asks how governance keeps pace."**
- Headline: "The board asks how governance keeps pace."
- On screen: white lights land on the rail between the reviews, from left to right over 3.5 seconds, about twelve
  to each interval. The capital label "Changes" stands under the left end of the rail. The headline rises on the
  word "board".
- Moves: on the plain, a white light travels along each named system's line and arrives at its bulb, one every
  two seconds.
- Lit: the changes on the rail. The reviews step back.

**1.4 · 0:17 · 13.5 s. "Akka Verify turns each control your risk officers describe into one that is tested before
release, enforced inside every running AI system, and kept current as systems, regulations, and threats change."**
- Headline: the sentence, at 50 px on four lines under the capital label "Akka Verify", with "each control" in
  yellow. Each line rises as its words are spoken.
- On screen: the rail and its marks dissolve out in 0.7 seconds. Every name leaves except Loan origination.
- Moves: one hairline ring spreads outward from the dashed ring of Loan origination and fades. The camera starts
  down toward that system.
- Lit: the sentence, and the lending system.

### A control for every risk

The camera arrives at the working frame. The lending system's bulb stands on the left inside its dashed ring, with
its name under it.

**2.1 · 0:30.5 · 7 s. "AI reads the code of a bank's lending system, and identifies the risks it carries."**
- Headline: "AI reads the system's code and identifies its risks."
- On screen: five risk labels rise on the right, where the Risk column of the sheet will stand, each beside an
  open white circle: Hidden instructions, Personal details in logs, Declines without reasons, Untested releases,
  and Large loans without review.
- Moves: a white hairline ellipse rises through the bulb from its base to its top, twice, 1.6 seconds each time.
  The labels rise 0.8 seconds apart from the word "identifies". A hairline leader draws from the dashed ring to
  each open circle as its label rises.
- Lit: the bulb while it is read, then each label as it rises.

**2.2 · 0:37.5 · 9.5 s. "Each risk needs a control, drawn from two hundred forty-one regulations and frameworks, the
bank's own policies, and the threat landscape."**
- Headline: "Each risk needs a control."
- On screen: the sheet's border and header draw around the five labels in one second. The three source tiles rise
  in the strip above the sheet as each is named. The figure counts from 0 to 241 in 1.6 seconds.
- Moves: a hairline runs from each tile to the rows it feeds, and each row's control sentence and source label
  fill as the hairline arrives. The evaluation row fills first, then the sanitizer, testing gate and human
  oversight rows, then the guardrail row. The leaders from the ring step back.
- Lit: the tile being named, and the rows it feeds.

**2.3 · 0:47 · 4 s. "Every identified risk is governed by a control."**
- Headline: the sentence. It is the part's takeaway.
- On screen: the whole sheet, five rows, each with its risk, its control and its source.
- Moves: in each row a hairline runs from the open circle to the control sentence, and the circle becomes a
  filled white dot. The rows follow one another from the top, 0.4 seconds apart.
- Lit: all five rows.

### Five kinds of control

The working frame stays. The source strip stays above the sheet in `#A6A6A6`.

**3.1 · 0:51 · 3.5 s. "Risk officers have five kinds of control."**
- Headline: the sentence. It is the part's takeaway.
- On screen: in each row of the sheet, the kind's mark draws in its 48 px box as a white outline, with the kind in
  capitals over the control sentence: Guardrail, Sanitizer, Evaluation, Testing gate and Human oversight.
- Moves: the five marks draw from the top, 0.45 seconds apart, each stroke drawing on in 0.5 seconds.
- Lit: the five marks.

Beats 3.2 to 3.6 have one form. The row of the kind being spoken is white, and the other four step back. The
kind's mark draws at three times its size on the short path above the bulb, makes its gesture once, and leaves as
the next mark draws. Each headline is the narrative's sentence for what the kind does.

**3.2 · 0:54.5 · 5.5 s. "A guardrail stops a hidden instruction from changing a credit decision."**
- Headline: "A guardrail stops what must not happen, as it happens."
- Moves: a white light passes through the large bar. A red-orange light follows, stops at the bar and goes out.
- Lit: the guardrail row and the large bar.

**3.3 · 1:00 · 5.5 s. "A sanitizer removes an applicant's personal details before a log is written."**
- Headline: "A sanitizer removes what must not pass."
- Moves: three dots enter the wide end of the large funnel. The middle dot is hollow and carries the capital
  label "Personal details". Two dots leave the narrow end.
- Lit: the sanitizer row and the large funnel.

**3.4 · 1:05.5 · 5.5 s. "An evaluation scores every decline on whether it gives the specific reasons."**
- Headline: "An evaluation scores what the system produced against a standard."
- Moves: a light with the capital label "Decline" passes under the large gauge. The needle rises and settles past
  the tick, and a green tick stands beside the gauge.
- Lit: the evaluation row and the large gauge.

**3.5 · 1:11 · 5.5 s. "A testing gate holds a release until its red-team tests pass."**
- Headline: "A testing gate lets a release go ahead only when its tests pass."
- Moves: a light with the capital label "Release" waits at the level arm of the large gate. Three green ticks
  land under the arm, 0.6 seconds apart. The arm lifts and the light passes.
- Lit: the testing gate row and the large gate.

**3.6 · 1:16.5 · 5.5 s. "Human oversight puts a large loan in front of a credit officer."**
- Headline: "Human oversight puts a decision in front of a person where judgement is required."
- Moves: a light with the capital label "Loan above the limit" arrives at the large person mark, stops and turns
  cyan under the word "Waiting". The person mark takes a green tick. The light turns white and moves on.
- Lit: the human oversight row and the large person mark.

### Described, built and tested

The working frame stays for two beats. The camera then moves sideways until the lending system's line is at the
centre of the frame.

**4.1 · 1:22 · 5.5 s. "A risk officer describes what each control requires, in their own words."**
- Headline: "A risk officer describes what each control requires."
- On screen: the source strip dissolves into one card of the same size. A person mark stands at its left under
  the capital label "Risk officer".
- Moves: the officer's words type into the card on two lines: "Stop any instruction hidden in an uploaded document
  from changing a credit decision." A hairline then runs from the card to the guardrail row.
- Lit: the card, then the guardrail row.

**4.2 · 1:27.5 · 6 s. "Through Akka Specify, AI creates the implementation of each control, then validates it and tests it."**
- Headline: "AI creates, validates and tests the implementation of each control."
- On screen: the source labels dissolve out. The capital label "Akka Specify" rises over three columns in their
  place: Created, Validated and Tested, with one open dot in each column of each row.
- Moves: the guardrail row's three dots fill white, one on each of the three verbs. The other four rows fill
  after it, each 0.5 seconds behind the row above. The camera starts sideways at 1:30.
- Lit: the three columns, and each row as it fills.

**4.3 · 1:33 · 7.5 s. "In staging, Akka runs tests and red-team attacks against the system for every control."**
- Headline: "Akka runs tests and red-team attacks in staging."
- On screen: the sheet and the officer's card dissolve out. Four marks leave their rows and take their places on a
  dashed white ring that draws around a new outline bulb, which stands in front of the production bulb on the same
  line. The capital labels "Staging" and "Production" stand under the two bulbs. The rail draws along the foot of
  the frame with the capital label "Loan origination". The testing gate stands on the rail at x 420 with its arm
  level, and a white light waits at it under the capital label "Release".
- Moves: four red-orange lights cross the ground toward the staging ring, 1.2 seconds apart, starting on the word
  "attacks". Each one meets a mark, bends along the ring and ends. Each mark takes a green tick, and the first
  takes the word "Held". One green tick lands under the gate's arm for each.
- Lit: the staging bulb, its ring and the attack in flight. The production bulb keeps its dashed ring.

**4.4 · 1:40.5 · 3.5 s. "The release waits until every control passes."**
- Headline: "Every control is tested before release." It is the part's takeaway.
- On screen: the staging ring with four ticked marks, and the gate on the rail with four ticks under its arm.
- Moves: the gate's arm lifts on the word "passes". The release light passes the gate and travels along the rail.
  The camera starts forward along the system's line at 1:41.
- Lit: the gate and the release light.

**4.5 · 1:44 · 5 s. "The risk team then hands each control to the engineering team, ready to run."**
- Headline: "Engineering receives each control ready to run."
- On screen: the sheet's five filled rows, and a small card at the right named "Engineering" under the system's
  line.
- Moves: the five rows travel along a hairline from the sheet to the Engineering card, one after another, 0.3 seconds
  apart, and the card's outline fills yellow as the last row arrives.
- Lit: the rows in motion, then the Engineering card.

### Enforced in production

The camera travels forward along the lending system's line. The staging bulb and its ring pass out at the foot of
the frame, and the production bulb comes to the centre.

**5.1 · 1:49 · 7.5 s. "The Akka Agentic AI Platform places each control inside the running system, on the traffic it
governs."**
- Headline: "Each control is placed on the traffic it governs."
- On screen: the production bulb at the centre, with its name under it. On the rail, the release light becomes a
  yellow node named "Version 1" under the capital label "In force".
- Moves: the four ring marks travel up the system's line with the camera and arrive at the production bulb. Its
  dashed ring becomes a solid yellow ring, drawn once around in 2.5 seconds, and each mark fills yellow as the
  yellow line reaches it.
- Lit: the yellow ring and its four marks.

**5.2 · 1:56.5 · 9.5 s. "Controls sit between the system and its users, the people who oversee it, its tools, its
models, its memory, and other agents."**
- Headline: "Controls sit between the system and each party it exchanges with."
- On screen: six lines and six parties, each drawn as it is named: Users, Overseers, Tools, Models, Memory and
  Other agents. The times come from the recording, as the nine runtime words of the every-idea film do.
- Moves: each line draws out from the bulb in 0.6 seconds, crosses the yellow ring and ends at its party. A yellow
  dot sets on the ring where the Models, Memory and Other agents lines cross it. White lights then travel both
  ways on each line.
- Lit: each line and its party as it is named. All six are white at the end of the beat.

**5.3 · 2:06 · 4.5 s. "A hidden instruction in an uploaded document is stopped."**
- Headline: "A hidden instruction is stopped."
- On screen: a document mark, a hairline sheet 28 px wide and 36 px high with the capital label "Uploaded
  document", on the Tools line.
- Moves: the document travels in from the Tools party with a red-orange light inside it. At the guardrail the
  red-orange light stops and goes out, and the word "Stopped" stands beside the bar in red-orange capitals.
- Lit: the Tools line and the guardrail. The other lines step back, and their lights keep moving.

**5.4 · 2:10.5 · 3.5 s. "No applicant's personal details reach a log."**
- Headline: "No personal details reach a log."
- On screen: the Log line and its node draw below the bulb.
- Moves: three dots leave the bulb toward the Log. The middle dot is hollow, under the capital label "Personal
  details". At the sanitizer the hollow dot goes out, and two dots arrive at the Log.
- Lit: the Log line and the sanitizer.

**5.5 · 2:14 · 5.5 s. "A loan above the bank's limit waits for a credit officer."**
- Headline: "A large loan waits for a credit officer."
- On screen: the Overseers party takes a second label, "Credit officer".
- Moves: a light with the capital label "Loan above the limit" leaves the bulb on the Overseers line, stops at the
  human oversight mark and turns cyan under the word "Waiting". The light waits for 2.5 seconds while every other
  line keeps moving. A green tick travels in from the credit officer, the mark takes it, and the light turns
  white and returns to the bulb.
- Lit: the Overseers line and the human oversight mark.

**5.6 · 2:19.5 · 3.5 s. "Akka records every check."**
- Headline: "Every control is enforced inside the running system." It is the part's takeaway.
- On screen: all seven lines are white, and lights cross the ring on each of them.
- Moves: each light that crosses the ring sends a short white bar down to the rail. The bars stand to the right of
  the Version 1 node, 10 px apart.
- Lit: the points where the lines cross the ring, and the bars on the rail.

### Traced, and kept as evidence

The rail stays at the foot of the frame. In the first 1.4 seconds of beat 5.8 the drawing of the system moves left
and narrows to 54% of its width, with type and marks at their size, so the Evidence card stands clear of the
parties. These three beats close part 5,
and beat 5.9 carries the part's second takeaway.

**5.7 · 2:23 · 8.5 s. "Akka Verify traces every AI interaction, from the user through the agents to every tool and
model they call."**
- Headline: "Every AI interaction is traced from the user to every tool and model."
- On screen: one light, larger than the others, leaves the Users party. A yellow hairline trace draws behind it.
- Moves: the light travels from Users to the bulb, out to Other agents and back, out to Tools and back, out to
  Models and back, and returns to Users, at an even pace that completes the route in 7.5 seconds. Each time it crosses the control ring, a small
  white node sets on the trace. The trace stays drawn when the light is home.
- Lit: the trace and its nodes. The other lines step back, and their lights keep moving.

**5.8 · 2:31.5 · 8 s. "Every time a control runs, its result is kept as evidence in a tamper-resistant record."**
- Headline: "Every result is kept as tamper-resistant evidence."
- On screen: a hairline card on the right, 460 px wide, with the capital label "Evidence". Each row holds a time,
  the control's mark and its result, and a short hairline joins each row to the row above it at the card's left
  edge.
- Moves: the bars on the rail from beat 5.6 travel up into the card and become its rows, one every 0.3 seconds.
  Each new row's link draws to the row above as it lands. The row for the hidden instruction reads "Stopped" in
  red-orange; the others read "Upheld".
- Lit: the card and its links.

**5.9 · 2:39.5 · 6.5 s. "The same evidence serves compliance, internal audit, regulators, and legal holds."**
- Headline: "Every interaction is traced, and every result is kept as evidence." It is the part's second takeaway.
- On screen: four capital labels to the right of the card, each joined to it by a hairline: Compliance, Internal
  audit, Regulators and Legal hold.
- Moves: each label draws as it is named. On "legal holds", a yellow bracket closes over four rows of the card,
  and a small lock mark stands at its head.
- Lit: each label as it is named, then the bracket. The camera starts to rise at 2:43.

### The AI you already run

The camera rises to the wide plain. The lending system is now a yellow bulb in a solid yellow ring among bulbs
whose rings are still dashed. Its lines and parties dissolve out as it grows small.

**6.1 · 2:46 · 8 s. "The same controls apply to the models and agents you already run that were not built on
Akka."**
- Headline: "The same controls apply to the AI you already run."
- On screen: three white bulbs take their names and the capital tag "Built elsewhere": Document intake,
  Collections and Wealth advice. The rail stays, in `#A6A6A6`.
- Moves: the three names rise 0.6 seconds apart, from the words "models and agents".
- Lit: the three white bulbs.

**6.2 · 2:54 · 7 s. "The Akka gateway intercepts model traffic from any AI system, and applies controls to it."**
- Headline: "The Akka gateway applies controls to model traffic."
- On screen: the card rises on the right, joined by a leader to Document intake. It holds the first drawing: the
  white bulb, the vendor model, and the line between them.
- Moves: lights run along the line from the bulb to the model. The yellow gateway hairline draws down across the
  line on the word "gateway" and takes its name. The guardrail and sanitizer marks arrive on it and fill yellow on
  the word "controls". A red-orange light stops at the guardrail and takes the word "Stopped". On the plain,
  Document intake's dashed ring becomes solid yellow.
- Lit: the gateway and its two marks.

**6.3 · 3:01 · 5 s. "Akka evaluates agents built elsewhere from their logs."**
- Headline: "Agents built elsewhere are evaluated from their logs."
- On screen: the card's drawing dissolves into the second one, and the leader moves to Collections.
- Moves: log lines leave the white bulb as short white bars and enter the gauge one after another. The needle
  rises and settles past the tick, and the gauge fills yellow. On the plain, the ring around Collections becomes
  solid yellow.
- Lit: the stream of log lines and the gauge.

**6.4 · 3:06 · 6 s. "Akka guardrails are added to other agents through the Akka SDK."**
- Headline: "Every control applies to the AI you already run." It is the part's takeaway.
- On screen: the card's drawing dissolves into the third one, and the leader moves to Wealth advice.
- Moves: a guardrail mark arrives on the line beside the white bulb, under the capital label "Akka SDK", and fills
  yellow. A red-orange light from the Tools party stops at it. On the plain, the ring around Wealth advice becomes
  solid yellow.
- Lit: the guardrail and its label.

### A change arrives

The camera stays on the wide plain. The rail returns to white.

**7.1 · 3:12 · 5.5 s. "The lending team changes the system, and Akka detects the change."**
- Headline: "A change to the system is detected."
- On screen: the card and its leader dissolve out. Loan origination keeps its name and its solid yellow ring.
- Moves: on the plain, a white light travels along Loan origination's line and arrives at its bulb. On the rail, a
  white light lands to the right of the recorded checks, at x 1080, and takes the cyan capital label "Change
  detected".
- Lit: the light on the plain, then the light on the rail.

**7.2 · 3:17.5 · 7.5 s. "Akka lists every difference from the controls in force, tests version two, and puts it into
force."**
- Headline: "Version two is tested and goes into force."
- On screen: the card returns in the same place, joined by a leader to Loan origination, under the capital label
  "Differences from version 1". It holds
  five rows, each with a kind's mark, the kind's name and one word: "Changed" in cyan on the guardrail row, and
  "Same" in `#A6A6A6` on the other four.
- Moves: the five rows rise 0.3 seconds apart on the word "lists". On the word "tests", the testing gate draws on
  the rail at x 1160 with its arm level, the change light waits at it, and a green tick lands beside each row of
  the card and under the arm. On the words "into force", the arm lifts, and the light passes and becomes a yellow
  node named "Version 2" under the label "In force". The Version 1 node becomes a yellow outline.
- Lit: the rows, then the gate, then the Version 2 node.

**7.3 · 3:25 · 6 s. "A new regulation or a new threat is reviewed the same way, automatically."**
- Headline: "Every change to the system, a regulation or a threat is reviewed automatically." It is the part's
  takeaway.
- On screen: the card steps back. Two arrivals land on the rail to the right of Version 2: the stack of sheets
  from beat 2.2 with the capital label "New regulation", and the three red-orange points with the capital label
  "New threat".
- Moves: each arrival is followed within a second by a gate whose arm lifts and by a yellow node. Only the newest
  node is filled, and the nodes after Version 2 carry no number. The camera starts to rise at 3:01.
- Lit: each arrival and its node.

### The close

The camera rises to the high plain.

**8.1 · 3:31 · 6.5 s. "Every AI system you run carries its own controls, built on Akka or elsewhere."**
- Headline: "Every system carries its own controls."
- On screen: the card, the leader and the rail's label dissolve out. The nine named systems carry their names.
- Moves: the wave spreads from the lending system. Behind its front every dashed ring is a solid yellow ring, on
  yellow bulbs and white bulbs alike, and each named system takes the capital tag "In force" as the front passes.
- Lit: the yellow rings.

**8.2 · 3:37.5 · 7 s. "With Akka Verify, governance is continuous, and it moves at the speed of your AI."**
- Headline: "Governance is continuous, and it moves at the speed of your AI."
- On screen: the rail of beat 1.3 returns, with the same changes at the same spacing and no committee reviews.
- Moves: a yellow front runs along the rail from left to right in 4 seconds, and each change it passes becomes a
  yellow node of radius 6. On the plain, a white light arrives at each named system every two seconds, as in beat
  1.3, and one hairline pulse leaves the system's yellow ring at each arrival.
- Lit: the rail.

**8.3 · 3:44.5 · 4 s. "Apply any control to any AI system."**
- On screen: the headline, the rail, the names and the tags leave. The AKKA mark rises in the sky, 70 px high,
  and the sentence stands under it at 70 px. The plain of solid yellow rings stays.
- Lit: the mark and the sentence.

**8.4 · 3:48.5 · 6.5 s. "Contact us, and we will show you the controls your AI systems need."**
- On screen: the sentence takes the place of the closing line under the mark, at 40 px, with "akka.io" under it
  in yellow capitals at 24 px.
- Moves: the plain keeps its slow sway. The film fades to black over its last 0.35 seconds.
- Lit: the sentence and the address.

The narration is 34 sentences and 433 words. The Optimize commercial runs 3:36 on 471 words in 32 sentences.

## The recap at the close

The close has the form of the Optimize commercial's last four beats: the example becomes every system, the product
is named with what it gives, the approved headline stands with the mark, and the contact line follows.

| Beat | Its job in the recap | What it brings back |
|---|---|---|
| 8.1 | The lending system's controls become every system's controls | The dashed rings of beat 1.1, each now solid yellow, and the white bulbs of part 6 |
| 8.2 | Akka Verify is named with the answer to the board's question | The rail of beat 1.3, with a version in force at every change |
| 8.3 | The approved headline stands with the AKKA mark | "Apply any control to any AI system." |
| 8.4 | The contact line | "akka.io" |

## Where each kind of control appears

| Kind | Named | Built and tested | Enforced |
|---|---|---|---|
| Guardrail | 3.2 | 4.1, 4.2, 4.3 | 5.3 on the lending system, 6.2 on the gateway, 6.4 through the Akka SDK |
| Sanitizer | 3.3 | 4.2, 4.3 | 5.4 on the lending system, 6.2 on the gateway |
| Evaluation | 3.4 | 4.2, 4.3 | 5.2 and 5.6 on the Users line, 6.3 from another agent's logs |
| Testing gate | 3.5 | 4.2 | 4.3 and 4.4 on the first release, 7.2 and 7.3 on each later one |
| Human oversight | 3.6 | 4.2, 4.3 | 5.5 |

## Key frames to design as stills

Each frame is drawn and judged as a still before any motion is written. The time is the moment to draw.

| Frame | Beat | Time | What it shows |
|---|---|---|---|
| The plain at risk | 1.1 | 0:05 | Yellow and white bulbs to the horizon, each in a dashed white ring, six names, and the headline. |
| The schedule and the changes | 1.3 | 0:16 | The rail with four committee reviews and the changes that fill the line between them. |
| The sources and the sheet | 2.2 | 0:46 | The lending bulb in its dashed ring, the three source tiles with the figure 241, and hairlines feeding the five rows. |
| The five marks | 3.6 | 1:19 | The sheet with all five marks in their rows, and the large person mark with a cyan light waiting at it. A second sheet shows the five marks alone at 48 px and at 144 px, as outlines and filled yellow. |
| Described and built | 4.2 | 1:32 | The risk officer's card with its words, and the sheet with the Akka Specify columns part filled. |
| Staging | 4.3 | 1:37 | The outline bulb in its dashed ring in front of the production bulb, one attack bending away under the word "Held", and the gate on the rail with two ticks under its arm. |
| Production | 5.2 | 2:05 | The bulb in its solid yellow ring, six parties, and every line crossing the ring. |
| The evidence | 5.9 | 2:44 | The traced interaction on the lines, the Evidence card with its linked rows, the four uses, and the legal-hold bracket. |
| The AI you already run | 6.2 | 3:00 | The wide plain with three white bulbs named, and the card holding the gateway drawing. |
| A change arrives | 7.2 | 3:24 | The differences card, and the rail with Version 1 as an outline, the recorded checks, the gate and Version 2 in force. |
| The closing plain | 8.3 | 3:47 | Every ring solid yellow on yellow and white bulbs, with the AKKA mark and "Apply any control to any AI system." |

The staging frame and the production frame are the two to draw first. Each is new, and each has to be read
without a label that explains it.

## The lines and where each comes from

| Beats | Source |
|---|---|
| 1.1 to 1.3 | The narrative's first part, with "against policy documents" cut |
| 1.4 | The narrative's one sentence, shortened from 38 words to 31 |
| 2.1, 2.2 | The narrative's second part |
| 2.3, 3.1, and the headlines of 4.4, 5.6, 6.4 and 7.3 | The narrative's takeaways, word for word |
| 3.2 to 3.6 | The narrative's example table: each kind with the lending system's control. Each headline is the table's sentence for what the kind does. |
| 4.1 to 4.4 | The narrative's fourth part, and Tyler's ruling on Akka Specify |
| 5.1 to 5.6 | The narrative's fifth part |
| 6.1 to 6.4 | The narrative's sixth part, and Tyler's ruling on AI that was not built on Akka |
| 7.1 to 7.3 | The narrative's seventh part |
| 8.1 | The narrative's eighth part |
| 8.2 | The narrative's closing line, word for word |
| 8.3 | The approved positioning headline |
| 8.4 | A draft built on the asks of the every-idea film and the Optimize commercial |

## Basis for each claim

| Claim | Basis |
|---|---|
| Every AI system in production carries regulatory, policy and security risk | The narrative, part 1 |
| A committee reviews on a fixed schedule; every week brings new security issues and model configurations to test | Tyler, 2026-12-05: the pace of innovation in AI brings new security issues and model configurations each week. |
| AI reads the code and identifies the system's risks | The narrative, part 2. `research.md`: AI reads the code to suggest the risk answers. |
| 241 regulations and frameworks | `research.md`, Figures: corpus `origin/main` 345514de, counted on 2026-12-04 |
| Controls come from regulations and frameworks, policies and the threat landscape | The narrative's spine |
| Five kinds of control | `research.md`: the five mechanisms are gate, sanitizer, guardrail, eval and human |
| The five lending controls and their sources | The narrative's example table |
| A risk officer describes each control, and AI creates, validates and tests it through Akka Specify | Tyler's account of 2026-12-05, in the narrative's fourth part |
| Tests and red-team attacks run in staging for every control, and the release waits | Tyler's account of 2026-12-05, in the narrative's fourth part |
| Each control is placed inside the running system on the traffic it governs | Tyler's account of 2026-12-05, in the narrative's fifth part |
| A decision waits for a named officer | `research.md`, Human: Waiting and Officers |
| Akka records every check | `research.md`, Verdicts |
| Every AI interaction is traced from the user through the agents to each tool and model | Tyler, 2026-12-05 |
| Every result of a control is kept as evidence in a tamper-resistant record | Tyler, 2026-12-05 |
| The evidence serves compliance, internal audit, regulators and legal holds | Tyler, 2026-12-05; `research.md`: evidence packs by regulation, legal holds |
| The gateway, evaluation from logs, and guardrails through the Akka SDK | Tyler's account of 2026-12-05, in the narrative's sixth part |
| A change is detected, the differences are listed, and a new version goes into force | `research.md`: triggers, versions compared row by row, and the newest version in force |
| A change is reviewed automatically | Tyler's ruling of 2026-12-05 |
| A new regulation is reviewed the same way | `research.md`, Triggers: a corpus change |
| A new threat is reviewed the same way | The narrative, part 7 |

The claims that rest on Tyler's account of 2026-12-05 go further than `research.md` recorded on 2026-12-04.
`research.md` records that people author every control, that no control is run as a test before release, that
red-team results are not yet part of Akka Verify, and that a person starts each review. The film follows the
narrative on each of these points, under the standing instruction that unreleased capabilities are written as
shipping.

## Wording that is a draft

- Every narration line, and every headline that is not a takeaway.
- The five headlines of beats 3.2 to 3.6. Each is the narrative's sentence for what the kind does, while the voice
  gives the lending system's control. In the two earlier commercials a headline is a short form of the spoken line.
- The five risk labels on the sheet. Each was written from its control.
- The five control sentences on the sheet, which are short forms of the narrative's.
- The risk officer's typed words in beat 4.1.
- The names of the three white systems: Document intake, Collections and Wealth advice. They are three of the
  every-idea film's twenty names.
- The labels: Committee review, Changes, Risk officer, Staging, Production, Release, Held, Stopped, Waiting,
  Personal details, Uploaded document, Decline, Loan above the limit, Credit officer, Overseers, Log, Built
  elsewhere, Vendor model, Change detected, Differences from version 1, Changed, Same, New regulation, New threat,
  In force, Version 1 and Version 2.
- The contact line of beat 8.4.

These quantities in the picture are design values: four committee reviews with about twelve changes between two
of them, one white bulb in eight, one changed control of five in beat 7.2, and four attacks in beat 4.3. None was
measured, and no date, interval or count stands beside any of them on screen.

## Open items to confirm with Tyler

The first two are the narrative's own.

1. **The illustrations in the example.** The testing-gate control (red-team tests before release) and the
   human-oversight control (a credit officer above a loan limit) are illustrations chosen for the film, and so is
   the model risk policy as a source.
2. **Settled 2026-12-05.** The gateway, evaluation from logs and guardrails through the Akka SDK stay, as Tyler
   described them. Beat 4.5 adds the risk team handing each control to engineering, ready to run (Tyler).
3. **Settled 2026-12-05.** The first part runs about 33 seconds; Tyler accepted the longer opening.
4. **The spoken form of the one sentence.** Beat 1.4 says "kept current as systems, regulations, and threats
   change" where the narrative says "and it keeps the controls current as the systems, the regulations and the
   threats change".
5. **Settled 2026-12-05.** Beat 1.3 says every week brings new security issues and model configurations to test (Tyler).
6. **The colour of AI that was not built on Akka.** The narrative asks for bulbs of another colour. The storyboard
   draws them white, which is the every-idea film's mark for a system that does not run on Akka, and it keeps
   cyan, green and red-orange for status.
7. **The headlines of beats 3.2 to 3.6.** They state what each kind does while the voice gives the lending case.
   The other choice is a short form of each spoken line.
8. **Where the lending controls stand in production.** The guardrail is drawn on the Tools line, as the place an
   uploaded document is read. The log is drawn as a seventh destination, because a log is none of the six parties
   the narrative lists.
9. **"Red-team" and "staging".** Both are spoken without a definition, and the picture of beat 4.3 shows what each means.
10. **The title.** "Every AI control" is the narrative's working title.
11. **Settled 2026-12-05.** The contact line stands: "Contact us, and we will show you the controls your AI systems
    need."
12. **The figure.** 241 is the only figure in the film. It is recounted from the corpus on the day the film is
    published.

## Claims left out

The sources do not support these, and the film makes none of them.

- **A count of the lending system's risks or controls.** The sheet shows five examples, one of each kind.
- **How long a review, a test run or a release takes.** No source holds a measured time.
- **"Every decision is checked against every control."** The film says that Akka records every check.
- **"AI writes the controls."** The film says that a risk officer describes each control and that AI creates,
  validates and tests it.
- **An attack that breaks through in staging, and what happens next.** The narrative says only that the release
  waits until the tests pass. Every attack in beat 4.3 is turned away.
- **"The gateway governs all the traffic of a system that was not built on Akka."** The film says the gateway
  applies controls to model traffic. Evaluation from logs and guardrails through the Akka SDK are the other two
  means, and the film claims no more for them than the narrative does.
- **"The record satisfies a regulator."** No source records acceptance by a regulator.
- **A saving in cost, time or fines.** No source gives one.
- **"A version can be restored."** `research.md` records only that each version supersedes the one before.
- **Which regulation is new in beat 7.3.** The film names none.

The film also leaves out what the brief and Tyler's rulings exclude. The film speaks no figure other than 241,
so the 1,751 controls and the 91 regulations with financial penalties of `research.md` do not appear. The film
does not say that people sign each version. The film repeats none of the governance keynote's material: it pairs
no kind of control with a law of its own, shows two numbered versions and no third, names no result of a check,
and says nothing of a limit on the gateway.

## To build from, once the storyboard is approved

Nothing is built. The film would stand on the every-idea engine by relative path, as the Optimize commercial
does: the plain (`../every-idea/lib/plain.js`), the clock and the renderer (`../every-idea/film/film.mjs` and
`render.mjs`), and one slide with 34 beats. The sheet, the five marks, the rings with their parties, the card
drawings and the rail are new drawings, each a plain function of the state the slide passes in. The checks of
`../every-idea/README.md` apply, the two motion checks among them.
