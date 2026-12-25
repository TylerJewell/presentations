# Discovery probes: proportion, outward research, and watching a run

Concepts for showing advanced probing in Specify's Discover station. The migration study
(`G:\My Drive\tyler\work\migration-strategies-2026-12\study.html`, section 5 and backlog M-59 to M-71,
M-96) supplies the inward probe capabilities. Migration stages are out of scope here.

## What exists today

- **Steps.** Discover runs as a rail of steps: Inputs, Research, Landscape, Market scan, Concepts, System,
  Mocks and Confirm (`discoverSteps.ts`). Its tabs are Understanding, Sources and wish list, Probes and
  Findings.
- **Probes tab.** It is a flat table of all 19 probes. Each shows Ran or Not run with a reason, below the
  source, the running instance and the study level.
- **How a run reports.** A probe run is a batch. The CLI writes `.akka/discovery/run.json` when the run
  ends. While it runs, it emits no progress, and it offers no estimate, cache or plan to confirm.
- **Research.** Research, Landscape and Market scan are agent steps, not probes. They have no shared
  contract with the probes: no question each answers, no effect tag and no record of what was read.
- **A failure that looks like a success.** In the loan demo the traffic probe sent 226 requests and got
  226 answers of 404, and the table still says Ran. A person watching the run would have seen it in
  seconds.

## Concept 1: every probe answers a question, inward or outward

A probe is an instrument that answers an open question. There are two families with one contract.

**Inward probes look at a system that exists:**
- passive: surface, schema, dependencies;
- live: traffic, sequence, ordering and the rest;
- comparison against a rebuild;
- extension packs for legacy languages.

**Outward probes look at the world around the idea:**

| Probe | Question it answers | Typical sources |
|---|---|---|
| competitors | Who already does this, and how? | product pages, docs, pricing, reviews |
| partners | What do the systems we must work with expect? | partner APIs, certification rules |
| analogues | Who solved the same shape of problem in another market? | case studies, papers, talks |
| standards and regulation | What rules bind it? | regulators, standards bodies |
| precedent | Has this organisation built something like it? | other systems' records, past ideas |

Each outward result is tagged as a **risk**, an **opportunity** or **inspiration**, and cites the source
and the date it was read.

**The shared contract** for every probe:
- the question it answers;
- an effect tag: passive, read or change (outward probes are always passive);
- an estimate, measured from past runs;
- what it read, with a count of each kind;
- an answer: answered, partly answered or not answered;
- the findings that cite it.

Research, Landscape and Market scan become outward probes. They stop being separate steps.

## Concept 2: the idea's shape sets discovery's proportion

Discovery has two dials, chosen when the topic is created and recorded in `topic.md`:

- **Inward depth:** skip, scoped read, targeted run or full diff (M-68, M-70).
- **Outward breadth:** none, quick look, landscape or full market.

The idea's shape picks the defaults:

| Shape | Inward | Outward |
|---|---|---|
| Extension to an existing system | scoped read | none |
| Change to one capability's behaviour | targeted run | quick look |
| A new system, with nothing to probe | skip | landscape or full market |
| Replacing a legacy system | full diff | landscape |

The person can move either dial. Lowering the inward dial from full diff needs a reason. The station shows
the two dials as a small grid, with a dot where the shape put the idea and a second dot where the person
moved it.

## Concept 3: the Discovery plan, before anything runs

A **Plan** view is the first thing Discover shows (M-61, M-63, M-71, M-96). It has three parts.

- **Questions to probes.** The open Unknowns and wish-list items sit on the left. The probe that answers
  each one sits on the right, split into inward and outward lanes. A question with no probe says so. By
  default at most five probes are selected, and the rest sit behind "more".
- **Estimate.** For each probe and in total:
  - time, taken from the last run on the same source hash, or "no prior run";
  - requests, for live probes;
  - model tokens, for outward probes, by input and output;
  - "cached", for passive probes whose source hash has not changed.
- **Gaps.**
  - Files that no adapter reads, counted by extension with one example (M-59).
  - The pack that would read them, if one is installed or available.
  - The missing flag a probe needs, such as `--source <path>` (M-60).

One button confirms the plan: "Run 6 probes · about 4 min · 220 requests · 40k tokens".

## Concept 4: watching probes run

While probes run, the Discover station shows a **Run** view styled like the console's traces.

- **Waterfall.** There is one row per probe, in lanes: queued, cached, running, done, failed and skipped.
  A probe's children are its units of work:
  - files read, for a passive probe;
  - requests sent, for a live probe;
  - sources fetched and model calls, for an outward probe.
- **Live counters for each probe:**
  - requests sent and answered, by status class;
  - files read and files skipped;
  - sources read;
  - tokens used.
- **Signals while it runs.** A probe flags a suspect result as it happens. Examples:
  - every answer is the same error;
  - nothing was read;
  - one source is cited by every result.

  The 404 case shows as "226 of 226 answered 404: check the address" while the probe is still running.
- **Control.**
  - Stop one probe or the whole run.
  - A thought added to the idea is taken between probes. The thoughts feature (kalix#17676) already
    supplies the break.
- **Conclusion.** Each probe closes with its answer to the question: answered, partly answered or not
  answered. The answer links to the findings it fed. The run then becomes the record, and the Run view
  replays it.
- **Shell.** The bottom bar shows "Discover · 4 of 7 probes · about 2 min left" from any page.

## Concept 5: results in two lanes

The Probes tab replaces the flat table with two lanes.

- **Into the system:** each probe card shows its question, effect tag, target, whether it was cached, its
  answer and the findings that cite it. Its signals are kept with the card, so a 404 run reads as "not
  answered" and not as Ran.
- **Out to the market:** a landscape board in three columns, Risks, Opportunities and Inspiration. Each
  item names the competitor, partner or analogue, its source and the date it was read. A second view
  places the companies found on a simple map of how close they are to the idea and whether they compete
  or partner.

## What it needs underneath

- **CLI:**
  - a probe event stream, `.akka/discovery/runs/<id>/events.jsonl`, with start, unit, signal and end
    events;
  - a companion route that follows the stream;
  - estimates and the cache (M-61, M-62);
  - the topic's two dials (M-68);
  - gap reporting (M-59, M-60).
- **Plugin:** outward probes run by the agent write the same events through a CLI tool, so the console
  shows both families the same way.
- **Console:** the Plan, Run and two-lane Probes views, behind a flag on in demo mode only.

## Suggested mocks

1. The Discovery plan: the shape dials, questions to probes, the estimate and the gaps. Two variants: an
   extension to an existing system and a new system.
2. Watching a run: the waterfall mid-run, with the 404 signal raised, and its conclusion.
3. Results in two lanes, with the outward landscape board.
