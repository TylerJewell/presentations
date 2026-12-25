# Ideas: one idea, from a sentence to shipped — storyboard

A 2-minute narrated film of the Akka local console's Ideas page (Specify › Ideas). Real console screens in demo mode
(kalix-console branch `tyler/ideas-record`, `http://localhost:3000/ideas?demo=on`), captured at 1920×1080 with pans,
zooms and a highlight on the part being spoken about. Few animations: the console carries the film.

**Spine.** One idea, adverse-action notices, is followed from the sentence its owner typed to the hand-over, and the
owner never leaves the console. Scene 1 says four ideas wait on the owner; scenes 5, 6 and 11 answer three of them,
so the film steps to two other ideas for the approval and the questions and comes back.

**Audience.** Product owners, IT managers and engineering leaders who will not open the IDE themselves.

**Pacing.** Dense film: pause 0.7 s between sentences, 1.0 s tail. 256 words of narration; 1:59.6.

| # | Scene (visual) | Narration | Time |
|---|---|---|---|
| | Title card: "The Ideas page follows one idea from its first sentence until it ships." | | 0:00–0:03 |
| 1 | The Ideas list in dark theme. Slow push in on the cards: station rails, Now, lane, cost against the limit, status chips. The four Needs you chips are highlighted. | "This is the Ideas page in the Akka local console. Each card is one idea, and its rail shows how far it has travelled. Four of them are waiting on me." | 0:03–0:15 |
| 2 | "Start with an idea" opens. The words are typed: "Tell a declined applicant why, and let them contest the decision." The owner picks Commit to internal systems and a 400 dollar limit. | "An idea starts as a sentence. I choose where it ships, and how much it may spend." | 0:15–0:22 |
| 3 | The notices idea opens into its workspace. Zoom to the header: lane, owner, cost meter at 311 of 400 dollars, After each station: Step. | "Opened, the idea becomes a workspace. Its cost runs against the limit, and I choose whether it pauses after each station." | 0:22–0:32 |
| 4 | Pan across the nine station cards, each lighting in turn: Discover to Ship; then what the station produced. | "A station is one step of the work: discover, specify, clarify, plan, tasks, implement, review, conform, and ship. Each one leaves a receipt of what it produced." | 0:32–0:46 |
| 5 | Joint applications with a co-applicant, at Specify. The header names the idea; the specification is read in place (user stories, requirements); the "Needs you" approval card is highlighted and Approve is pressed; "Approved the spec" is recorded. | "On this idea, the AI has written the specification, and nothing moves on until I approve it." | 0:46–0:54 |
| 6 | Brokers submit applications, at Clarify. Three open question cards; the third is answered as a binding decision, with its answer and owner typed, and the decision is recorded. | "Another idea has three open questions, and my answer becomes a recorded decision." | 0:54–1:00 |
| 7 | Back on the notices idea: Implement, visit 2. The run card, the task progress bar at 133 of 134 done, then the run card's model, tokens and cost. | "Back on the first idea, each implementation run is recorded with its tasks, model, tokens, and cost." | 1:00–1:08 |
| 8 | The transcript of that run on the right. The failing `NoticeDeadlinesTest.fridayEveningContest` is open, then the turn that fixed it and the passing run. | "In the transcript beside the work, a test failed on a Friday deadline, and the next turn fixed it." | 1:08–1:15 |
| 9 | The timeline in the header. The jump back from Review to Plan is highlighted; the highlight is dragged left to Plan, visit 1; the station card's "1/2" and the body follow, showing why it was sent back. | "Review sent this one back to the plan, and the timeline keeps both visits. I drag back to see the first plan and why it changed." | 1:15–1:25 |
| 10 | Implement visit 1: the Superseded chip, the red point on the timeline, then the Failed run. | "Nothing is overwritten: the earlier visit and its failed run stay on the record." | 1:25–1:31 |
| 11 | Conform. Exit conditions: 35 met, 3 waiting. Two sign-off cards, each leading with its condition; one is signed off. | "Conform checks the conditions the organisation set before anything ships. Two need a person's sign-off, and I give mine here." | 1:31–1:41 |
| 12 | The notices idea's Ship station: the lane strip ends at Internal CI/CD continues, Outside Akka. Then the shipped idea in the list, Loan application intake: its Shipped and Read-only chips and Start a follow-up. | "The idea is handed to our own delivery pipeline. A shipped idea is read-only; further work starts as a follow-up." | 1:41–1:50 |
| 13 | Pull back to the whole workspace, then to the list. End card at 1:56: "Every station, decision and run is on the record." | "From a sentence to shipped, every station, decision, and run is on the record." | 1:50–2:00 |

**Terms explained at first use:** station (scene 4), receipt (scene 4), specification (scene 5), transcript (scene 8),
timeline (scene 9), conditions (scene 11), lane (scene 2, as "where it ships").

**What is real and what is demo data.** All screens are the real console in demo mode. The ideas, people, costs and
transcripts are the demo fixture; nothing is presented as a customer's record.

**What the demo cannot show.** The notices idea cannot be shown turning to Shipped: the demo has no write that ships
an idea, and the same idea is needed at Conform for the sign-off. Scene 12 shows the notices idea's lane up to the
hand-over and then the demo's shipped idea for the read-only state and the follow-up.
