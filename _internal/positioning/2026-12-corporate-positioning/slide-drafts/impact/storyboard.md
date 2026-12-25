# Storyboard: "AI with Akka transforms IT solutions delivery."

Three treatments of one slide, built as `p1`, `p2` and `p3`. Open `preview.html` from disk and press PageDown.
Tyler chose `p2`. `p2.js` draws its own road and needs only `ix.js` beside it.

## Wording

- Headline (settled): AI with Akka transforms IT solutions delivery.
- Subtitle (settled): IT can be freed from funding cycles, scarce experts, hand-offs and gated reviews.
- Stage names on `p2` (settled): Plan, Budget, Allocate, Build, Test, Review, Release.
- Stage names on `p1` and `p3` (earlier draft): Plan, Budget, Allocate, Execute, Test, Review, Migrate.
- Constraint names on the picture (from the subtitle): Funding cycles, Scarce experts, Hand-offs, Gated reviews.
- One more word on the picture (draft): Production.
- Every talk track is a draft and starts "Draft."
- The slide shows 36 words.

## The picture `p1` and `p3` share

Seven lanes lie on the plain and run away from the viewer. Each lane belongs to one stage. Distance along a lane is
calendar time, and no scale is drawn. A stage is four white slabs of work.

- Beat 1. The stages are built in series. Each stage starts at the depth where the stage before it ended, so the
  seven step away into the distance. Production is a yellow line at the far end. The four constraints are drawn as
  the things that hold a stage at its depth.
- Beat 2. The constraints let go, nearest first. Every stage slides down its lane toward the viewer, shortens and
  turns yellow. Migrate keeps its length. The production line comes forward to the end of Migrate. A dashed outline
  stays where each stage was, and each constraint stays on the slide in grey.
- Hold. One line of light crosses the lanes together, again and again, and the production line thickens each time
  the light reaches it.

The camera holds still. Nothing shown leaves the slide.

## The treatments

| Slide | Constraints | Where the stages come to rest |
|---|---|---|
| `p1` Barriers on the road | Four fences across the whole road, named at the left. They fold down flat. | Side by side at the front. |
| `p2` Stages held by cables | Four named anchors beside the road. A taut cable runs from each anchor to each thing it holds, and draws back. | Side by side at the front, in about 5% of the length they had in series. |
| `p3` Stages that overlap | Four fences, each across only the lanes it holds, named at the right. They fold down flat. | A short flight of overlapping steps. |

## `p2`, the chosen treatment

- The view is long and from high up, so the far stages are about two thirds the size of the near ones. The road
  runs from y = 440 to y = 806 on the 1920 by 1080 stage, and the stage names stand under it to y = 856.
- Each stage is four white slabs. Each stage starts where the stage before it ended, with a gap between them.
- Funding cycles holds Budget. Scarce experts holds Allocate and Build. Gated reviews holds Review and Release.
  These three anchors stand at the right, and their cables run to the near right corner of each stage.
- Hand-offs stands at the left. One cable runs from it to the link between each pair of consecutive stages. A
  link is a short tie from the far corner of one stage to the near corner of the next.
- No two cables cross.
- Beat 2. The cables draw back into their anchors, nearest first, and the anchors and their names turn grey.
  Each stage slides down its lane, closes into one slab and turns yellow. The six stages before Release come to
  rest side by side at the near edge. Release keeps a tail about three times as long and ends on the production
  line. The production line comes to rest 4.4% of the way along the road, so the collapsed cycle is about 5% of
  the length of the cycle in series.
- The slide holds on that frame. `p2` has no line of light, because the collapsed stages are too short for one
  to cross.

## Drafts inside the picture

- On `p1` and `p3`, which stage each constraint holds is a draft: Funding cycles holds Allocate, Scarce experts
  holds Execute, Hand-offs holds Test, and Gated reviews holds Migrate. A constraint also holds every stage after
  its own. `HOLDS` in `ix.js` sets it. `FORCES` in `p2.js` sets what each constraint holds on `p2`.
- The length of each stage and how far the stages overlap are illustrative. No source gives a total length.
- Migrate keeps its length, and Release on `p2` keeps a tail, because `2026-12-it-delivery-cycle/report.md`
  section 4 records that data migration and stateful cutover keep their calendar time.
- The slide carries no customer figure. The measured Akka results cover Execute (Build on `p2`) and Test, and the
  picture covers all seven stages. The 5% on `p2` is illustrative.

## Frames

`shots/` holds headless captures at slide times inside the motion and at both holds. A frame is made with
`preview.html?capture=1&t=<seconds>#s=<slide id>`. `shots/p2-before/` holds the earlier `p2.js`, which called
`IX.road`, and its frames.
