# Slide 2 mocks: time to production

This folder holds eight mocks of slide 2 of the executive deck and one variant of mock 02. Mocks 01 to 05 are
round one. Mocks 06 to 08 are round two. Each mock is a standalone 1920 by 1080 HTML page with a PNG render at
1920 by 1080 and a second render at 1280 by 720. `contact.png` shows round one on one sheet, and
`contact-round2.png` shows round two. The live deck is unchanged. This folder is
gitignored under `/_internal/`, and nothing is committed.

The five round-one mocks carry the same eleven systems in the same order, the same headline and the same team
sentence. No mock in either round has a source line or a footnote.

## Round two: mocks 06, 07 and 08

Tyler reviewed mocks 01 to 05 and found all five too busy. Round two builds only on mock 03, the ladder of
Years, Months, Weeks, Days and Hours. Mocks 06, 07 and 08 are the current candidates, and
`contact-round2.png` shows the three on one sheet. The sections after this one describe round one.

The three mocks share one layout. The calendar years sit in a left column. Each of the five rows holds one or
two systems, and each system is a logo, a time and one line of seven words or fewer. The upper right of the
slide is empty. No mock shows the word "Instant", a production dot, a status tag, a legend or the team
sentence. A dashed rule under Hours leaves the ladder open.

Each mock has 87 words against the limit of 90. The headline, the unit words, the years, the times and the
bank's label are 40 of the 87. The line under each logo is 22 px, the times are 36 px, and the logos are 29 to
55 px tall.

The three mocks differ only in how they draw the collapse.

| Mock | Render | How the collapse is drawn |
|---|---|---|
| 06 log words | `C:\Users\tyler\competition\_internal\positioning\2026-12-what-akka-enables\mocks\06-log-words.png` | Each unit word is 0.72 times the size of the word above: 140, 101, 73, 52 and 38 px. A dashed box under Hours is the size the next word would take, and the box is empty. |
| 07 log ladder | `C:\Users\tyler\competition\_internal\positioning\2026-12-what-akka-enables\mocks\07-log-ladder.png` | Each row has a bar that stands for one unit. The bar's first cell is the next unit: one month in 12, one week in 4.35, one day in 7, one hour in 24. That cell opens out into the whole bar of the row below. The opening under Hours is dashed and its bar is empty. |
| 08 log dots | `C:\Users\tyler\competition\_internal\positioning\2026-12-what-akka-enables\mocks\08-log-dots.png` | Each row has a yellow disc whose area is the length of its unit. The year disc is 112 px across, the month disc 32 px, the week disc 16 px and the day disc 6 px. The hour disc would be 1.2 px across and is drawn at 3 px. |

Mock 08 is the recommendation. Its discs are drawn to scale for years, months, weeks and days, so the picture
shows the true size of each step. Its unit words stay one size, so the Hours row reads as easily as the Years
row. Mock 06 is the plainest of the three, and its two newest rows carry its smallest words. Mock 07 states
the log scale most literally, and it has the most drawing of the three.

The four steps from a year to an hour divide by 12, 4.35, 7 and 24. The geometric mean of the four is 9.7.

Changes to the facts in round two:

- Manulife AI agents and the three John Hancock mainframe systems are off the slide, on Tyler's instruction.
  John Hancock appears once, in the Hours row, and the Days row holds one system.
- The year column reads 2018–2021 for Years, 2024–2026 for Months, 2025–2026 for Weeks, and 2026 for Days and
  for Hours.
- The Coupang line leaves out "over" and "20-year-old". The Manulife line reads "2,000 tests pass" for 2,000
  of 2,000 underwriting test cases. The Dojo line reads "built by graduates" for college graduates.
- Swiggy's system name is still the placeholder "[System name]".
- Mocks 01 to 05 and the variant of mock 02 still show "Instant". They are kept as the record of round one.

## Tyler's points, numbered for the tables below

| # | Point |
|---|---|
| 1 | Tell the story up front: the time is collapsing |
| 2 | Sequence the stories so the trend is an obvious, striking visual |
| 3 | Senior engineers built the older systems; college graduates and product managers built Dojo and John Hancock |
| 4 | Actual customer logos; the names must not get lost |
| 5 | Clear that the systems run in production |
| 6 | The summary sentence says AI is accelerating time to production, with no before and after |
| 7 | Company and system are kept distinct, never mixed in one list |
| 8 | Show the complexity of each project |
| 9 | Bars with the critical information inside each bar |
| 10 | Emphasise that the acceleration went into overdrive in the last twelve months |
| 11 | Capture time to production rapidly approaching "instant" |

Points 1 and 6 are met the same way in every mock: the headline reads "AI is accelerating time to production."
Point 3 is met the same way in every mock: one sentence names who built which systems.

## The mocks

### 01 finish line

- Page: `C:\Users\tyler\competition\_internal\positioning\2026-12-what-akka-enables\mocks\01-finish-line.html`
- Render: `C:\Users\tyler\competition\_internal\positioning\2026-12-what-akka-enables\mocks\01-finish-line.png`

Every bar ends at one white vertical line labelled "In production". A bar's length is the system's time to
production on a linear scale of 67.5 px a month. The Verizon bar is 1,620 px long, and the six yellow bars of
the last 12 months run from 135 px down to 7 px. The axis under the bars ends at the production line with the
word "Instant" in yellow.

| | |
|---|---|
| Handled well | 5: one production line, and the two systems that are not in production are open outlines set back from it. 9: the Verizon and Swiggy bars hold the logo, system, fact and figure, and the Coupang bar holds the logo and figure. 7 and 8: system and fact are two separate lines in every row. |
| Handled weakly | 9 for the 2026 systems: their bars are too short to hold text, so the text sits to the left. 4: the logos follow the bar ends and do not line up in a column. 11: the yellow bars are small marks at the right edge, and the eye goes to the white bars first. |

### 02 vanishing point

- Page: `C:\Users\tyler\competition\_internal\positioning\2026-12-what-akka-enables\mocks\02-vanishing-point.html`
- Render: `C:\Users\tyler\competition\_internal\positioning\2026-12-what-akka-enables\mocks\02-vanishing-point.png`

Each system is a row of blocks, and one block is one month. The rows are centred on one vertical axis, so the
shape narrows from 24 blocks to slivers 2.5 to 5.5 px wide. The word "Instant" sits under the point where the rows
end. The year column prints 2026 six times, and six of the eleven rows are yellow.

| | |
|---|---|
| Handled well | 2 and 11: one shape, read from top to bottom, ends at "Instant". 4: the logos sit along the left edge of the shape at 29 to 55 px tall. 10: the last 12 months take six of the eleven rows. 7: the logo is on the left of the blocks, and the figure and system are on the right. |
| Handled weakly | 9: no information sits inside a bar; the figure, system and fact sit to the right of the blocks. 5: production status is a green dot beside each figure. 3: the team sentence is at the top right and is not tied to rows. |

### 02 variant without fact lines

- Page: `C:\Users\tyler\competition\_internal\positioning\2026-12-what-akka-enables\mocks\02-vanishing-point-lean.html`
- Render: `C:\Users\tyler\competition\_internal\positioning\2026-12-what-akka-enables\mocks\02-vanishing-point-lean.png`

The variant is mock 02 with the fact line removed from every row. The shape is centred on the stage, and the
system names are 22 px. The variant does not meet point 8. The section "Word count and text size" explains why
the variant exists.

### 03 unit staircase

- Page: `C:\Users\tyler\competition\_internal\positioning\2026-12-what-akka-enables\mocks\03-unit-staircase.html`
- Render: `C:\Users\tyler\competition\_internal\positioning\2026-12-what-akka-enables\mocks\03-unit-staircase.png`

Six words name the unit of time: Years, Months, Weeks, Days, Hours, Instant. The words are set in 72 px type,
the largest on the slide after the 84 px headline. Each word starts 54 px to the right of the word above, so
the words step down the slide. Each system sits in the band of its unit, and the "Instant" band is yellow and
holds no system.

| | |
|---|---|
| Handled well | 11: the word "Instant" ends the sequence in 72 px yellow type. 4: each logo sits beside its figure at 27 to 53 px tall. 7 and 8: logo, figure, system and fact have fixed positions in every entry. |
| Handled weakly | 9: the mock has no bars. 2: the bands are not to scale, so 24 months and 14 months look alike. 10: the six systems of the last 12 months are spread over four bands and are marked only by yellow figures. |

### 04 cliff

- Page: `C:\Users\tyler\competition\_internal\positioning\2026-12-what-akka-enables\mocks\04-cliff.html`
- Render: `C:\Users\tyler\competition\_internal\positioning\2026-12-what-akka-enables\mocks\04-cliff.png`

The horizontal axis is the calendar at 180 px a year, from 2018 to the end of 2026. Each system is a step, and
the step's height is its time to production. The Verizon step is 660 px tall. The six steps of the last 12
months share the final 180 px, and the tallest of the six is 55 px. The floor of the chart is labelled
"Instant".

| | |
|---|---|
| Handled well | 10: the last 12 months hold six systems in one ninth of the chart's width. 1 and 2: the outline of the steps is the largest shape in any of the five mocks. 4 for Verizon and Swiggy, whose logos sit inside their steps at the largest size in any mock. |
| Handled weakly | 4 and 7 for eight of the eleven systems: those eight are read from a panel of small entries with 16 px fact text, and the panel is close to the four-column table that was rejected. The Coupang logo sits above its step. A step's width is the time until the next system, and a reader can take that width for the system's duration. |

### 05 clocks

- Page: `C:\Users\tyler\competition\_internal\positioning\2026-12-what-akka-enables\mocks\05-clocks.html`
- Render: `C:\Users\tyler\competition\_internal\positioning\2026-12-what-akka-enables\mocks\05-clocks.png`

Each system has a clock face that stands for 24 months. The filled part of the face is the time to production.
The Verizon face is full, and the last four faces hold a wedge about 3 px wide at the rim. The second row
holds the six systems of the last 12 months in yellow.

| | |
|---|---|
| Handled well | 4 and 7: every cell has the same order of clock, figure, logo, system and fact. 10: the last 12 months have their own row. 5: a green dot follows the figure of each system in production. |
| Handled weakly | 2 and 11: eleven cells of equal size read as a grid, and the earlier version was rejected as too uniform. 9: the mock has no bars. |

## Recommendation

Mock 02, vanishing point, is the recommendation.

- The narrowing shape is visible on the contact sheet, at a size where the text cannot be read.
- The scale is linear and countable: one block is one month. Mock 02 needs no log scale and no magnified inset.
- The logos sit in sequence along one edge of the shape, and no logo is under 29 px tall.
- The last 12 months take six of the eleven rows. The year column reads 2018, 2021, 2024, 2025, 2025, and then
  2026 six times.
- Mock 02 keeps its shape when the fact lines are removed.

Mock 01, finish line, is the second choice. Mock 01 follows point 9 most closely, and its production line is
the clearest answer to point 5.

## Word count and text size

The five mocks have between 195 and 203 words each. The deck's budget is 70 words a slide. The fact lines
account for 79 of the 195 words in mock 02, so the fact lines alone exceed the budget.

Fact lines are 16 to 17.5 px in the five mocks, and system names are 17.5 to 19 px. The Verizon and Swiggy
steps in mock 04 are the exception, with 22 px facts and 28 px system names. The deck's floor for labels is
20 px. Status labels ("Going live now", "Rewrite", "Pre-production") are 14 to 14.5 px.

The earlier version of the slide was rejected for too much small text, and point 8 asks for the complexity of
every project. A slide with eleven systems cannot meet both. The variant of mock 02 shows the slide without
fact lines: 116 words, and system names at 22 px. Tyler decides whether the fact lines stay on the slide or
move to the speaker and to later slides.

## Headline

Every mock uses "AI is accelerating time to production." Three alternatives state the same idea within eight
words:

- "With AI, time to production is approaching instant."
- "AI is collapsing time to production."
- "AI keeps shortening time to production."

## Concepts explored and set aside

| Concept | Reason it was set aside |
|---|---|
| Countdown ring of nested arcs | Labels for eleven arcs do not fit beside the arcs |
| One vertical column per system | Eleven columns are 147 px wide each, too narrow for a readable logo |
| Flags on drop lines along a time axis | The six 2026 systems sit within one year of the axis, and their labels need a fan of leader lines |
| Line on a log scale or a ladder of units | Repeats the rejected line chart |
| True-time Gantt chart | At 15 px a month, the four systems that took under a week are each under 4 px wide |
| Squares sized by duration | Area exaggerates: the 24-month square has 144 times the area of the 2-month square |
| Magnified inset for the last 12 months | The magnified bars look long again, which works against point 11 |
| Nested rectangles in perspective | The inner rectangles cannot hold a label |
| One axis with every system as a point | Six systems land within the last two months of the axis |

## Logos

Every customer logo in the mocks is the customer's real logo. No stand-in is used. Each logo was converted to
one colour, `#F1F1F1`, and sized by eye so the marks carry the same weight. Mock 01 inverts the logos that sit
inside white bars.

| Logo | File in `logos\` | Source |
|---|---|---|
| Verizon | `verizon.svg` | Wikimedia Commons, "Verizon 2024.svg" |
| Swiggy | `swiggy.svg` | English Wikipedia, "Swiggy Logo.svg" |
| Coupang | `coupang.svg` | Wikimedia Commons, "Coupang logo.svg" |
| Manulife | `manulife.svg` | Wikimedia Commons, "Manulife logo (2018).svg" |
| John Hancock | `johnhancock.svg` | Wikimedia Commons, "John Hancock Insurance Logo.svg" |
| Dojo | `dojo.svg` | `docs.dojo.tech/images/logo_dark.svg`, Dojo's developer documentation site |
| CCS Medical | `ccsmedical.svg` | Inline SVG in the header of `ccsmed.com` |
| Air Canada | `aircanada.svg` | Wikimedia Commons, "Air Canada 2017.svg" |
| Capital One | `capitalone.svg` | Wikimedia Commons, "Capital One logo.svg" |

- The CCS Medical header logo carries a "30 years" anniversary lockup. The lockup was removed, and the mark
  reads "CCS".
- The Capital One logo is in the folder and appears in no mock. Capital One has no duration, so it is not a
  timed point.
- The bank has no logo in any mock or in this folder. The bank appears as the typeset label "The
  eighth-largest global bank".
- The PNG files in `C:\Users\tyler\competition\dev-presentation\assets\logos\` (`verizon.png`, `swiggy.png`,
  `capitalone.png`) are 362 by 247 photo tiles with a logo laid over a photograph. They were not used.
- Permission to show each customer's logo in the deck was not checked.

## Drawing rules used in the mocks

- The sequence is the build order in the brief, with Air Canada after the bank and before the Manulife
  underwriting calculator.
- "The last 12 months" covers the six systems dated 2026, and those six are yellow.
- Lengths are drawn in months. Twelve weeks is 2.76 months, 96 hours is 0.13 months, and 72 hours is 0.10
  months.
- "A few weeks" is drawn as three weeks. "Under a week" is drawn as one week.
- The narrowest marks are widened so they stay visible. Mock 02 draws the 72-hour sliver 2.5 px wide. Mock 05
  draws the 72-hour and 96-hour wedges 3 px wide at the rim.
- Coupang is drawn at 9 months to production. The 6 months to build is not shown.
- Mock 03 places Verizon (24 months) and Swiggy (14 months) in the "Years" band because each took more than a
  year. Every other system sits in the band of the unit its time is quoted in.
- Mock 04 places each system in its year. Systems that share a year divide the year's width evenly in build
  order, because the months are unknown.
- The green dot follows the brief's "year in production" column. The bank carries "Going live now" in cyan.
  The John Hancock licensing and compensation system carries "Pre-production". Air Canada carries "Rewrite"
  and no dot.
- The Manulife underwriting fact reads "2,000 of 2,000 test cases pass". The brief's wording was "matched".
- Mock 04 shortens four facts to fit its panel: Dojo, Air Canada, the Manulife underwriting calculator and the
  John Hancock licensing and compensation system.
- Mocks 02 and 03 leave "Replaced a decade-old Oracle platform" out of the Verizon line. Mocks 01, 04 and 05
  carry it.

## Placeholders and fact gaps

- **Swiggy system name.** The name is unknown. Every mock shows "[System name]" in a dashed box.
- **Air Canada production status.** The status is unknown. Air Canada is shown as a 72-hour rewrite and is not
  marked as in production.
- **Manulife underwriting calculator and the three John Hancock mainframe systems.** Both carry the green
  production dot on the strength of the brief's "year in production" column. The brief gives no separate
  confirmation that either is live.
- **The bank.** "Going live now" was true on the date of the brief. The status needs a check on the day the
  deck is shown.
- **"A few weeks".** The bank's time to production has no exact length. Three weeks is a drawing choice.
- **Months within a year.** The months are unknown, so no mock places a system at a month.
- **Teams.** The brief gives the team for Verizon, Swiggy, Coupang, Dojo and John Hancock. The team sentence
  names those five and assigns no team to Manulife, CCS Medical, the bank or Air Canada.
- **Complexity facts.** CCS Medical has no scale figure in the brief, so its line states the migration. The
  Manulife AI agents line gives a speed gain and no size. The Dojo line gives the team and no size.
- **Unused fact.** The John Hancock licensing and compensation system took about 200 hours of people's time.
  No mock shows that figure.
- **Sources.** Every figure in the mocks comes from the brief of 2026-12-06 and the Air Canada message that
  followed it. No primary source was supplied for any figure, so none is listed here.

## Renders

The PNG files were rendered with Playwright in Edge at a 1920 by 1080 viewport. The 1280 by 720 copies are the
same page at a device scale factor of 0.667. `contact.png` is an ffmpeg tile of the six 1920 by 1080 renders.
