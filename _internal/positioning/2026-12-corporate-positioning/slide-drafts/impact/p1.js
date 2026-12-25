/* P1. Barriers on the road. The road is drawn by IX.road in ix.js: seven lanes run away from the viewer, one for each
   stage, and distance along a lane is calendar time. The four constraints the subtitle names stand across the road
   as fences, each in front of the stage it holds, with its name at its left end. On the first beat the stages are
   built in series behind the fences. On the second beat the fences fold down flat, nearest first, and the stages
   slide forward and run together. The talk track is a draft. */
IX.road({
  id: 'p1', title: 'Barriers on the road', force: 'fence',
  /* the road stands right of centre, so the constraint names have the plain to its left and Production the right;
     the camera is high, so the far stages stand large */
  geo: { VX: 1030, VY: 160, HC: 640 },
  beats: [
    { t: 12.0, say: "Draft. Enterprise IT delivers a solution in seven stages: plan, budget, allocate, execute, test, review, and migrate. Four constraints hold those stages in series. Funding cycles decide when the money is approved. Scarce experts decide when the work is staffed. Hand-offs pass the work from one owner to the next. Gated reviews approve a finished system before it moves on." },
    { t: 20.8, say: "Draft. AI with Akka frees IT solutions delivery from those four constraints. Every stage shortens, and the stages run together. Migration keeps its calendar time, because moving data and cutting over a running system still take it. Your people still make every decision." },
  ],
});
