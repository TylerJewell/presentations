# Lowering the cost of AI — blog plan

The plan starts with the problem an executive actually holds, and the tactics stay
inside the articles. A CFO approving AI spend is not choosing a cache-hit rate. The
question at that level is which reductions are available, what each one requires of
the business, and which of them are real once the work is verified.

## Where CloudZero stops

CloudZero's `blog/tag/ai-cost-optimization` covers this ground and most of its posts
end at visibility. The recurring sentence is "you cannot optimize what you cannot
see," after which the post finishes. Allocation is treated as the deliverable.

Their tactical posts hand the mechanism back to the model vendor: the batch API at
50% off, prompt caching at 90%, a cheaper model tier, provisioned throughput. The
batch API, the cache discount, the cheaper tier and provisioned throughput are all
procurement decisions. No post on the tag changes what the workload consumes —
fewer calls, different control flow, a check in place of a model call, work that is
not repeated after a failure.

Their original data is survey data. One ROI survey of finance leaders is cited
across the tag, and one anonymized customer's "$1M saved, 50% compute reduction" is
recycled from post to post. Figures from Epoch AI, Gartner, the FinOps Foundation
and Deloitte carry the technical claims. There is no benchmark on the tag.

The exceptions are `blog/repo-rightsizing` and `blog/right-size-existing-skills`,
both recent, both carrying real call-site data, both selling an Apache-2.0 audit
tool. Those two posts are the closest thing on the tag to what Akka should publish.

Akka's own blog carries no post about AI cost. Nothing on token spend, GPU
economics, inference cost, model selection or unit economics. The performance posts
predate agentic AI and cover clustering, gRPC and stream parallelization.

## The editorial position

CloudZero measures the cost. Akka changes it. Every post carries a mechanism and a
number, and says which numbers are measured and which are modelled.

---

# The pillar

## Lowering the cost of AI

**Standfirst** The reductions a finance team can approve on its own have the lowest
ceiling, and the reductions that matter are architecture decisions made before the
first prompt is written.

**Who it is written for.** A CFO, a CIO, or a CEO who has approved AI spend, has
watched it grow faster than the traffic behind it, and wants to know what can
actually be done about it. The post names every category of reduction available,
says what each requires of the business, and says what limits it. The tactics
belong to the posts beneath it.

**The map the post documents.** Each category gets what it changes, what it costs
to adopt, what caps it, and where Akka sits.

- *Buying the same consumption for less.* Annual commit tiers, batch pricing,
  reserved capacity, provider negotiation. No engineering work is required and no
  system changes. Most programmes begin here. The vendor sets the ceiling, and
  every competitor can buy the same discount.

- *Consuming less for the same work.* Right-sizing the model to the turn, serving a
  repeated answer from cache, compressing retrieved context, and training a
  specialist on work that repeats. Engineering work is required, and the shape of
  the workload sets how much is available. A large company with uniform traffic has
  more of it available than a larger one without.

- *Not paying twice for work already done.* An agent that fails partway and
  restarts from the beginning pays again for everything it completed. Reserved capacity bills for the hours in which it
  answered no request. Where separate services meter one request, each is
  provisioned for peak on its own, so a traffic shape that peaks once is paid for
  repeatedly. None of this appears as a line item, and an invisible cost survives
  budget review.

- *Paying for verified outcomes.* A rate card prices attempts and a
  business receives outcomes. Without cost per verified task, a cheaper model that
  fails more often reads as a saving on every dashboard the finance team owns.

- *Owning the compute.* Serving open-weight models on owned or reserved
  capacity converts a variable per-token cost into a fixed capacity cost. That
  changes the shape of the spend before it changes the size, and it introduces
  utilization as the thing that decides the unit price.

- *Reducing what has to be built and rebuilt.* The software around the agents
  carries its own cost, and rework consumes engineering capacity that was already
  paid for. Industry measurement puts that loss at 20 to 40% of capacity.

- *Reducing governance and downtime exposure.* Regulatory penalty exposure, audit
  effort, and the cost of an outage in a revenue-bearing flow all sit in the same
  budget and none of them is priced per token.

**What the post concludes.** Procurement moves are the ones a finance team
can execute alone, and they are capped by what the vendor offers. Everything with a
larger ceiling requires a change to how the system is built. AI cost is therefore
decided by an architecture choice taken long before anyone tunes a prompt.

**Substance** `website/efficiency.html:423-430` for the separately metered
services and their billing units, `:449` for a year of five trillion tokens at
$1.67M against $8.09M graded at matched accuracy, `:602-603` for cost per verified
task, `:321-330` for the a16z COGS figures and the McKinsey rework range.
`_internal/akka-tco-analysis.md:55-67` for the Azure reference-stack figures and
`:181` for the downtime basis. `~/calculator/sovereign.html` for the
consumption-side arithmetic and the owned-compute derivation.

**Adapts** `blog/ai-cost-optimization` and `blog/ai-cost-management`, CloudZero's
own pillar pages, which say the spend hides inside generic compute lines and stop
at the observation.

**Length** About 4,000 words. The post stays above the arithmetic and links down to
it. Writable now on material that is already public, and it routes to
`/calculator`.

---

# The posts beneath it

Every post below takes a category from the map and carries the arithmetic the
pillar links to. Titles stay at the level of the problem; the tactics live in the sections.

## Paying twice for the same work

Where separately metered services, peak provisioning, idle capacity, a slow memory
read that provokes a redundant model call, and a restart that repeats completed
work all put money on the bill without appearing as a line item. The post is the
architecture argument in its plainest form, and no competitor has written it.

Substance: `website/efficiency.html:423-430`, `:425`,
`website/guides-agent-costs-outrun-traffic.html:151,193`,
`_internal/akka-tco-analysis.md:93`, `_wip/aws-akka-cost-table.html:81-120`,
`website/guides-what-idle-agents-cost.html:179`. Links the published
`blog/the-database-is-the-bottleneck` and `blog/akka-edge-exploring-scale-to-zero`,
which cover that ground already.

## The cost of a wrong answer

Cost per verified task, defined and computed. What the numerator has to carry: the
tokens the failed runs consumed, the retries, the evaluation's own tokens, and the
human time an escalation takes. Where the agent token multipliers quoted across the
industry come from. A worked calculation moving cost per verified task from $0.0152
to $0.0031 as tokens per task fall from 3,900 to 760 at better quality. The
promotion gate that decides whether a candidate model ships.

Substance: `website/efficiency.html:602-603`,
`website/guides-did-a-cheaper-model-save-money.html:121-153`,
`sales-presentation/slides/opt-02-economics/slide.html:101-115`,
`opt-05-prove/slide.html:18-42`,
`blog-technical/posts/we-ported-65-oss-projects.html`.

Adapts `blog/ai-cost-reduction` and `blog/llm-cost-optimization`, which both close
on "cost per outcome" and neither defines nor computes one.

## Spending less on every request

The consumption-side techniques, each written as a range. Model choice bound to the
individual turn. Cascade priced by its escalation rate. Prompt caching and
the session affinity it depends on. Semantic response caching. Compression of retrieved context.

Substance: `~/calculator/sovereign.html:489-527` and `:664-760` for the composition
order and the arithmetic; `opt-02-economics/slide.html:23-37` for the subscription
against metered comparison; `website/guides-routing-a-request-to-the-right-model.html:122,150-154`
for the policy inputs.

Adapts `blog/llm-cost-optimization` and `blog/amazon-bedrock-costs`, which cite
routing savings of 30% to 70% with no mechanism.

**Note** No claim for sticky session routing, semantic caching or prompt
compression appears anywhere in the Akka corpus. The calculator prices each of them
and the product pages describe none. The post explains what each technique requires
of a runtime and makes no claim about what Akka ships until that is confirmed.

## Owning the compute

What changes when open weights run on capacity the business holds. The derivation
from a per-node-hour rate to a per-million-token rate. What the rate cards say
across the hyperscalers and the neoclouds. Utilization as the thing that sets the
unit price. Training a specialist on work that repeats, with repetition measured per
use case before any training runs. Break-even restated in headcount, which is the
unit an executive already budgets in.

Substance: `~/calculator/sovereign.html` — `hostMultiplier()`, the provider and
neocloud rate cards, the model catalogue, the workload repetition coefficients, and
`computeBreakEven()`. `~/calculator/audit/AUDIT.md` §E and §G for what is sourced
and what is assumed. `opt-01-problem/slide.html:31-68` for the third-party
benchmarks. `opt-02-economics/slide.html:65-110` for the modelled result and the
crossover.

Adapts `blog/inference-cost`, which asks whether to self-host and answers
qualitatively with no break-even and no cost per million tokens, and
`blog/ai-cost-optimization`, which prices an 8×H100 node at $71,800 a month on
demand and then says nothing about utilization.

**Note** `enablement/03-solution-akka-optimize.md:74-81` requires that Swiggy's
measured 22% is never attached to the "up to 80%" claim.

## We audit our own cost model

Every vendor publishes a calculator and every calculator flatters its author, so we
run a standing audit against ours and publish what it finds. The rules the audit
runs under. The Azure error that recorded a control plane as free compute and
understated a competitor by roughly $2.3M at five trillion tokens, which survived
until a reviewer asked why a free runtime at that scale made commercial sense. What we still cannot confirm, and the correction log.

Substance: `~/calculator/audit/AUDIT.md` in full, and the `corrections` and
`confidence` blocks in `~/calculator/audit/rates.json`.

Adapts nothing. No post on the tag reviews its own numbers adversarially.

**Decision required** `AUDIT.md` carries an honesty register naming the places the
model currently favours Akka, including an AWS reserved discount assumed at 50% and
never verified, which moves Akka's cost by ±39%. Publishing the register puts every
bias it names in the open. The decision to publish it is yours. Publishing the
method without the register is still ahead of anything on the tag.

---

# How unmeasured techniques are written

Serving throughput, the adapter coefficients behind small-model savings, and the
routing techniques the sovereign calculator prices all lack statistics good enough
to publish as a figure. A post covering any of them describes a technique and never
reports a result. Each such section carries the mechanism stated plainly enough
that a reader can decide whether their workload has the shape it needs, the range
the technique reaches with the arithmetic that produces both ends, what holds the
saving at the low end, and what carries it to the high end.

A reader who can place their own workload against the last two learns more than a
single averaged percentage would tell them, and the post survives the day someone
measures it properly. `~/calculator/audit/AUDIT.md` §G already treats serving
throughput this way and is the model to follow.

Any figure that is measured stays labelled as measured. Swiggy at 144ms to 71ms
with 22% fewer tokens is measured. The techniques written as ranges carry no
measurement of their own.

# Voice and format, taken from the published posts

Read `we-ported-65-oss-projects`, `build-and-run-apps-with-6-9s-availability` and
`agentic-systems-are-distributed-systems` before drafting. What they hold in
common:

- **Short titles.** "Go Slow to Go Fast." "The database is the bottleneck."
  "99.9999% app availability." "Agentic systems are distributed systems." Short,
  declarative, and carrying the claim the post makes.
- **A one-sentence standfirst** stating the finding before any context arrives.
- **First-person plural** — we built, we measured, we found. The published posts do
  not write around the authors.
- **Short section headings.** "The impact of downtime." "The cost of adding nines."
  "Summary Metrics." "Lessons Learned." Every one is a short noun phrase.
- **Length follows the evidence.** A structural argument runs about 1,600 words. A
  cost model walked through end to end runs about 5,700. A reported benchmark runs
  about 9,800. No published post is padded to a target.
- **Tables carry the data.** The port benchmark and the availability post both put
  their figures in tables and use prose to say what each table means.

# Topics we do not write

The exclusion on business-case content removes CloudZero's largest cluster —
`are-ai-costs-worth-it`, `unit-economics-of-water`, `ai-finops`,
`price-ai-correctly`, `building-systems-for-ai`, `cloud-unit-costs`,
`guide-to-ai-finops`, `ai-vendor-lock-in`. Each argues for measuring whether AI was
worth it. One concludes that the answer is to raise your prices. Akka has nothing
to add there and no product behind it.

Also excluded: tagging and allocation frameworks (`tag-ai-cloud-spend` and
`tag-track-ai-spend`, which are the same post twice), the tool roundups and buyer's
guides, sustainability, and anomaly detection. Those sell a cost platform. We do
not have one.

# Resolve before writing

| Item | Where | Effect |
|---|---|---|
| AWS reserved discount assumed at 50%, never verified, moves Akka cost ±39% | `~/calculator/audit/AUDIT.md` honesty register #3 | Every dollar figure in the pillar rests on it |
| Dojo permitted in public, or not | `_internal/akka-facts.md:38` forbids it; `website/efficiency.html:380` uses it | Resolve before any post names it. `slides/13-customers/slide.html:67` anonymizes to "Global Payments Processor" and that is the safe pattern |
| Fox at 150,000 → 22,000 cores has thin sourcing and is absent from the case study | `website/efficiency.html:374` only | Verify before it carries the pillar |
| All customer figures are self-reported | `website/efficiency.html:581` states it | Keep the disclosure in any post using them |
| Akka Specify positioning is unpublished | `akka-specify-modernization-positioning.md:3` | Nothing from it enters a post without sign-off |
| Optimize console and targeting figures are illustrative | `opt-04`, `opt-07`, no source line | Never presented as measured |

# Sequence

The pillar is written first and published on material that is already public. The
pillar establishes the map, and every post beneath it arrives as a link out of a
category the pillar has already named. "Paying twice for the same work" and "The cost of a
wrong answer" follow next and need nothing new. "Spending less on every request"
and "Owning the compute" carry range treatments throughout, though a throughput
benchmark would convert the widest range in "Owning the compute" into a figure and
is the measurement worth funding first. "We audit our own cost model" waits on one
decision.
