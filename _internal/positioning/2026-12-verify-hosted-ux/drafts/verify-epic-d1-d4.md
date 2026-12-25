@ennru @aludwiko, the Verify services in this epic build on akka/akka-verify, and four design choices touch your work there. I have decided them as below and would like your agreement, or your objection, before any work starts in akka-verify.

**D1. The corpus lives in akka-verify.** akka/akka-verify#4 becomes the `corpus` service (#17780): corpus versions, frameworks, the control catalogue and the corporate set. akka-optimize's `registry` keeps only bundle and output bytes. This replaces delineation §3, which put the corpus in `registry`. A deployment with only Verify then needs no Optimize service for its content. akka/akka-verify#2 is contained in #4 and would close.

**D2. `programs` owns the risk survey's answer sets.** `SurveyEntity` in #4 stores one saved survey with per-answer edits. Programs needs frozen, versioned answer sets that record Not answered. The `programs` service (#17785) takes over `SurveyEntity` and adds freezing and answer-set versions. The survey definition stays with the corpus.

**D3. A Verify parent on the akka-optimize pattern.** #4 builds on `akka-javasdk-parent:3.7.1` directly. The Verify services get a parent module like akka-optimize's `akka-service-parent`, depending on `service-auth` as a published artifact and sharing its testkit (#17773, #17774). akka-optimize would publish `service-auth` for this.

**D4. Hosted areas key on the system id.** `/verdicts` and `/compliance` key on the generated system id in `.akka/system.yaml`, not on a local folder name. The CLI's move of these areas to `/api/verify/` (#17778) uses the same key, so local and hosted records agree.

The akka/cli issues #17777 (contract fixtures), #17778 and #17779 (the `/api/verify/` areas and relay) do not touch akka-verify, and they can start now.

Two questions for you:
1. Do D1 to D4 work for you, and for the branches you have in flight (`003-survey-summary`, `004-risk-survey-result`)?
2. akka-verify has issues turned off, so these issues are in lightbend/kalix. Would you rather turn issues on there and move them?
