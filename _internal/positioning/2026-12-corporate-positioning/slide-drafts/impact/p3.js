/* P3. Stages that overlap. The road is drawn by IX.road in ix.js, from the camera of P1. It differs from P1 in two
   things. Each fence crosses only the lanes of the stages it holds, so the four step back along the right of the
   road with their names at their right ends, and Production is named at the left end of its line. And each stage
   starts while the stage before it is still under way, so the seven come to rest as a short flight of overlapping
   steps at the front of the road, and Migrate keeps its length. The talk track is a draft. */
IX.road({
  id: 'p3', title: 'Stages that overlap', force: 'fence',
  geo: { VX: 1030, VY: 160, HC: 640, PART: true, SIDE: 'right', PRSIDE: 'left', STEP: 0.05, LA: 0.085, TAIL: [1.305, 1.52] },
  beats: [
    { t: 12.0, say: "Draft. Enterprise IT delivers a solution in seven stages: plan, budget, allocate, execute, test, review, and migrate. Four constraints hold those stages in series. Funding cycles decide when the money is approved. Scarce experts decide when the work is staffed. Hand-offs pass the work from one owner to the next. Gated reviews approve a finished system before it moves on." },
    { t: 20.8, say: "Draft. AI with Akka frees IT solutions delivery from those four constraints. Every stage shortens, and each stage starts while the stage before it is still under way. Migration keeps its calendar time, because moving data and cutting over a running system still take it. Your people still make every decision." },
  ],
});
