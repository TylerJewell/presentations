/* P2. Stages held by cables. The road is drawn by IX.road in ix.js: seven lanes run away from the viewer, one for each
   stage, and distance along a lane is calendar time. The four constraints the subtitle names are anchors beside the
   road, set in a column with the nearest constraint lowest. On the first beat the stages are built in series, and
   as each held stage starts, a cable runs from its anchor to the stage's near corner and stays taut. On the second
   beat the cables let go and draw back to their anchors, nearest first, and the stages slide forward and run
   together. The talk track is a draft. */
IX.road({
  id: 'p2', title: 'Stages held by cables', force: 'cable',
  anchor: { x: 1500, ys: [703, 623, 543, 463] },
  /* narrower lanes than P1, so the word Production clears the anchors once its line has come forward; the word
     stands above its line at first, clear of the farthest cable */
  geo: { LANEW: 160, PR: [-34, 0] },
  beats: [
    { t: 12.0, say: "Draft. Enterprise IT delivers a solution in seven stages: plan, budget, allocate, execute, test, review, and migrate. Four constraints hold those stages in series. Funding cycles decide when the money is approved. Scarce experts decide when the work is staffed. Hand-offs pass the work from one owner to the next. Gated reviews approve a finished system before it moves on." },
    { t: 20.8, say: "Draft. AI with Akka frees IT solutions delivery from those four constraints. Every stage shortens, and the stages run together. Migration keeps its calendar time, because moving data and cutting over a running system still take it. Your people still make every decision." },
  ],
});
