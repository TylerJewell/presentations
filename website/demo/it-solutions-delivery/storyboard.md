# The transformation of IT solutions delivery with AI: storyboard

Draft of 2026-12-12. Every heading, subtitle and line below is draft wording for Tyler to rewrite, except the lines
marked (Tyler), which are his.

## The piece

- **Title (draft):** The transformation of IT solutions delivery with AI
- **Subtitle (Tyler, from the slide):** IT can be freed from funding cycles, scarce experts, hand-offs and gated reviews.
- **Readers:** the CIO and the chief AI officer (CAIO), together. One piece serves both.
- **Form:** a post on the Akka blog of 5,000 to 6,000 words, one figure per section, ported with
  `tools/blog-technical/port.py`. Animated figures ship as silent MP4 loops with poster frames, as in "The economics of
  modernization with AI".
- **Relation to the economics article:** the economics article covers what a rebuild costs and saves. This piece covers
  the cycle every system passes through, which stages change and who owns each change. The CAIO reads this piece first.
  A CIO with a legacy estate reads the economics article first. Each piece links to the other at named sections.
- **The deck:** the slide "AI with Akka transforms IT solutions delivery." (Tyler) summarizes the piece. No PDF copy.
- **Plan and research:** `_internal/positioning/2026-12-it-delivery-cycle/` (`article-plan.md`, `report.md`,
  `stages.md`, `sources.md`).

## Settled by Tyler (2026-12-12)

- Always "IT solutions delivery", never "IT delivery" alone.
- The stages are plan, budget, allocate, build, test, review and release.
- Enterprises do not wait. The cycle is serial work that the delivery structure requires. No "waiting" framing.
- The CAIO claim is that modernization and the transformation of IT solutions delivery are the highest-impact,
  lowest-cost uses of AI available now.
- The customer projects on deck slide 2 are the end-to-end proof points, with pieces missing on each.
- Plan, Budget and Allocate rest on argument and anecdotal evidence.
- CCS Medical is not named.

## Sourcing

- Every figure carries a numbered footnote: public data (publisher, title, date), customer data (rank and industry;
  Coupang and Dojo by name), or Akka programs (the 65-port program, the recorded walkthrough).
- Public evidence leads each claim, and customer evidence follows it.
- No heading carries a percentage or a count, and no heading announces evidence.
- Every quotation is checked against the live page before publication. Snippet-only sources are not quoted.

## The spine

The piece opens on the cycle as enterprise IT runs it: seven stages, each with an owner, run in series. It shows that
each earlier method shortened one stage. It then states the CAIO's position: AI budgets are large and measured returns
are rare. Modernization is the use of AI whose return can be measured before it is funded, at a token cost that has
fallen tenfold a year. With AI and Akka, the seven stages run together. The piece closes on what stays with people
and on where to start.

## What the picture means

The economics article's marks keep their meanings. This piece adds three.

| Mark | Meaning |
|---|---|
| A bulb lit white | An existing system |
| A bulb lit yellow | A system in production built with Akka |
| A hairline across the ground | A station every system's line crosses |
| A person mark | A decision a person signs |
| The band at the horizon | The Akka runtime |
| A lane of seven segments | The IT solutions delivery cycle for one system, plan to release, left to right (new) |
| An owner mark above a segment | The owner of that stage: CIO, CFO, PMO, architecture board, CISO and risk, change authority (new) |
| A short bar an owner leaves on the ground | A rule set once that every later system passes under (new) |

## The look

The commercial's rules hold: sharp marks at full colour, hairlines for light, no glow, haze, blur or grain, one
headline at a time, one drawing at a time, large. The camera holds still, and framing changes by dissolve. Market data
is drawn as plain charts in the house palette.

## Sections

### TL;DR

- Enterprise IT delivers every system through plan, budget, allocate, build, test, review and release, in series.
- Agile, DevOps, cloud and AI coding tools each shortened one stage.
- AI with Akka runs the stages together, with each idea inside a token budget.
- Modernization is where a CAIO can show the return on AI first.

### 1. Enterprise IT delivers every system through one serial cycle

1. **Each stage of IT solutions delivery has its own owner and ends at an approval.**
   - Figure 1 (animated): one lane of seven segments drawn left to right. Each segment fills with its activity, and
     its owner mark appears above it. A gate closes each segment before the next begins.
   - Evidence: Stage-Gate describes the model as "logical, linear and sequential". ITIL 4 change enablement authorizes
     each change. The EU Digital Operational Resilience Act requires every ICT change at a financial firm to be
     recorded, tested, assessed, approved, implemented and verified.
   - Figure 2: a thin table of the seven stages with owner, output and the gate that ends it (`stages.md`).
2. **Writing and testing code is a quarter to a third of the time from idea to launch.**
   - Bain, Technology Report 2025: "about 25% to 35%". The rest of the cycle is planning, funding, staffing, review
     and release.
   - No public source measures the average time from idea to production. The piece states none.

### 2. Each earlier method shortened one stage

1. **Agile, DevOps, cloud and low-code each shortened one stage and left the others in series.**
   - Figure 3 (animated): five copies of the lane, one per method. In each, one segment shortens and turns yellow.
   - Evidence: DORA's change lead time starts at the commit. Forrester named the agile result "water-Scrum-fall".
2. **AI coding tools shortened the build and added work to review and release.**
   - Figure 4: three bars. Teams with high AI adoption completed 21% more tasks, merged 98% more pull requests and
     spent 91% more time in review (Faros, 2025).
   - Accenture, July 2026: "AI sped up execution, not delivery."

### 3. The chief AI officer needs a return that can be measured

1. **Few companies have measured a large return on AI.**
   - Figure 5: a thin table of surveys with each question's wording. Gartner: 13% of CIOs report significant or
     transformational value. CIO.com: 19% say AI initiatives met or exceeded their goals. BCG: 5% generate
     measurable value at scale.
2. **Few chief AI officers control the AI investment decision.**
   - Figure 6: horizontal bars. The final decision-maker for major AI investments is the CEO at 40% of companies, the
     CIO at 23% and the CAIO at 4% (Verdantix, 2026). 18% of CAIOs report full control (IBM, 2026).
3. **Modernization and the transformation of IT solutions delivery are the highest-impact, lowest-cost uses of AI
   available now.** (Tyler's claim)
   - Impact: about 80% of US federal IT spend goes to operating existing systems (GAO-25-107795). BCG reports the
     technology function's share of AI value rising from 7% to 13% and names legacy modernization as a source of
     value.
   - Cost: the price of a fixed level of AI capability has fallen about tenfold a year (a16z; Epoch AI). Figure 7
     (animated): the price line falls across the plain.
   - Measurement: a modernization has a known run cost, a metered token cost and an original system to check against,
     so its return is measured before it is funded.
   - Link: the economics article, "A company can estimate the model usage of a rebuild before it starts".

### 4. With AI and Akka, the stages of IT solutions delivery run together

1. **One idea crosses every stage in one pass.**
   - Figure 8 (animated), the piece's main figure and the deck slide: the serial lane from Figure 1. The four named
     constraints (funding cycles, scarce experts, hand-offs, gated reviews) hold the segments in series. The
     constraints release, and the seven segments draw together and overlap in a short span. Release keeps a short
     tail for the calendar time data migration needs.
2. **Plan: a committee can choose from built systems that carry a measured cost.** (argued)
3. **Budget: each idea runs inside a token budget with an owner, a forecast and limits.** Akka Optimize records the
   cost at every station. (built)
4. **Allocate: the build starts on stubs while access is granted, and AI does the work that scarce experts did.**
   Dojo's system was built by college graduates and product managers. (argued, with one customer)
5. **Build: AI composes each system on a runtime known before any code is generated.** (measured: the 65-port program)
6. **Test: every test case runs through the original system and the replacement.** (measured: 2,000 of 2,000 cases
   at a Fortune Global 500 insurer)
7. **Review: each owner sets a rule once, and every system is built under it.**
   - Figure 9 (animated): owner marks above the stations, each leaving a short bar on the ground that every later
     line passes under. (built: exit conditions, the conformance verdict, the ship receipt, Akka Verify)
8. **Release: each capability moves in its own reversible step.** (planned by Akka Specify)

### 5. Customer projects show the cycle shortening from years to hours

1. **Time to production for Akka customer projects fell from years to hours.**
   - Figure 10 (animated): the year line from deck slide 2, as a dot plot on a log time axis.
   - Named: Coupang, Dojo. Others by rank and industry: a Fortune 500 telecommunications company, a food delivery
     company, a top-5 North American bank, a Fortune Global 500 insurer, a major airline.
   - Each figure states where it ends: production, pre-production or release-ready.

### 6. AI with Akka leaves the decisions, the sign-offs and the migration calendar with people

- People choose which ideas reach production and set the total budget.
- Owners still grant access to systems and data.
- Sign-offs that law, audit or policy assign to a person stay with that person.
- Change calendars, data migration, the cutover of stateful systems and the parallel run keep calendar time.
- Each owner decides whether to adopt a rule set once. Akka makes the change possible.
- Link: the economics article, "Data migration and cutover still take calendar time".

### 7. The CIO and the CAIO can read one cycle from the same measures

- Figure 11: a thin table of measures, the source of each number and its reader: lead time per idea, token cost per
  idea, parity result, rules passed and waived, systems in production.

### Limits of the evidence

- No single customer record covers every stage from intake to release. The slide 2 projects are the end-to-end
  measures, each with gaps that the notes name.
- Plan, Budget and Allocate rest on argument and the experience of customers.

### Where to start

- The offer sentence from the deck, if Tyler keeps a call to action: "We can help you modernize any legacy system in
  under a week." (Tyler)

## Open items

1. The title, and whether it keeps "transforms".
2. Whether Verizon and Swiggy are named in a public post or described by rank and industry.
3. Start and end definitions for each slide 2 figure; the airline appears as 36 hours on one slide and 72 on another.
4. Which token figure appears: $94.84 measured, $69 to $1,302 at list prices, or under $10,000 on average.
5. Whether MIT's 95% pilot figure appears.
6. "Tokenized automation" defined in one clause, or replaced by "token budget" for bank readers.
7. The close: the offer sentence or no call to action.
8. Gartner, McKinsey, MIT NANDA, IBM's CAIO report, Ramp and Faros to be read in full before quotation.
9. Figure 8 follows the deck slide's final treatment, once Tyler picks one.
