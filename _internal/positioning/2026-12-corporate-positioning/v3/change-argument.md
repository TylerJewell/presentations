# The enterprise change argument and the platform overview

- **Status, 2026-12-25:** Claude's recommendations for Tyler to review. Tyler has not approved any of them. The staged pages and the deck are unchanged.
- **Compared with:** the staged platform pages of 2026-12-15 (`overview.html` in this folder, and `../../2026-12-{specify,sdk,verify,optimize}-page/`), and the executive deck in `../../2026-12-what-akka-enables/`. The page copy was read. The rendered pages were not reviewed.

## Recommendation

Use the change argument to open the overview. Keep the category line, "We provide a platform for scaling AI, efficiently." AI has made code faster to write, and each change still goes through every stage of IT solutions delivery.

The staged overview already says that funding cycles, scarce experts, hand-offs and gated reviews hold every stage in series. `positioning.md` says that writing and testing code takes about 25% to 35% of the time from an idea to a product launch (Bain, 2025). The change argument applies both statements to every change an enterprise makes.

## Coverage of each kind of change

Policy change is an addition to the original list.

| Change | Staged pages | Executive deck |
|---|---|---|
| Patching | Overview: "Instant patching", "Rebuilding costs less than patching." | Slides 11 and 16 |
| Modernization | Overview and Specify | Slides 5 to 10 |
| Ideation | Overview: "Every idea gets its own factory." | Slides 18 and 19 |
| Integrations | Specify: "Build and test while access is being granted." | Slide 8 |
| Policy change | Verify: "Risk officers write controls in their own words." | Slide 12 |

## Proposed changes to the staged overview

1. Name the kinds of change under "AI with Akka transforms IT solutions delivery." The headline and the section order stay. Draft copy: "AI has made code faster to write. Patches, modernizations, new ideas, integrations and policy changes still go through every stage of IT solutions delivery in series."
2. Add conformance testing. The overview gives it one clause, "tests every case against the original". Slide 10 of the deck covers it in full.
3. Add one line on integrations. The overview does not cover them.

This recommendation changes no copy on the Specify, SDK, Verify and Optimize pages. Tyler decided on 2026-12-12 that solution pages name no constraint.

## Corrections to make before the overview is published

- The overview says "Every system Akka builds runs active-active across regions and clouds." Active-active is an option, and many customers run one region.
- The overview says "Every stage of IT solutions delivery runs in hours." `positioning.md` says data migration and cutover still take calendar time.

## Proposed changes to the executive deck

- Add a slide before slide 2 that names the kinds of change. Draft headline: "AI creates more change than enterprises can release."
- Present the customer timelines on slide 2 as evidence that faster release is possible.
- Present the constraints on slide 15 as the reasons change is slow to release.
- Keep slide 18 after slide 15. Slide 18 says token budget and ideas are the only limits, and slide 15 shows the other constraints removed.

## Wording to change in the original argument

| Original | Concern | Use |
|---|---|---|
| "Absorb" | An executive needs it explained. | "Release safely" |
| "Promises" | An executive needs it explained. | "What the system must keep doing" |
| "Any change safe" | The evidence covers a rebuilt system compared with the original before release. | State that comparison. |
| "Verified, not reviewed" | A regulated bank still requires human review. | "Reviewers review less" |
| "Change management" | Executives associate it with training or an approval board. | "Change", with each kind named |
| "Hold none of it" and "neither competitor can claim" | Neither statement has a source. | Source each claim before it is used. |

The tagline pairs two contrasting sentences, a form the house language rules ban. The hyperscaler contrast belongs in battlecards, because the platform overview shows Akka running on AWS, Microsoft Azure and Google Cloud.

## Open checks

- Confirm that the product can replay real history against a new version before that demo is offered.
- Confirm that the product can answer "Why does this exist?" for any line of generated code before that demo is offered.
- Tyler decides whether to draft the overview changes in a separate copy, the deck changes, or both.

## The original argument

These lines are quoted from the document Tyler shared on 2026-12-25.

```text
AI makes change cheap to produce. Akka makes it safe to absorb.

The category is a platform for continuous change. The enterprise problem it answers: AI has removed the constraint on producing change, and the new constraint is how fast an organisation can absorb change without breaking what it has promised.

- Kinds of change, from Tyler's note to Darin: patching, modernization, ideation / insights, integrations.
- Pillars: "Intent that survives change", "Changes verified, not reviewed", "Evolution without disruption".
- Line for a hyperscaler comparison: "They sell you the capacity to change. We sell you the capacity to absorb it."
- Line for a low-code comparison: "They limit what you can build to make change safe. We make change safe without the limit."
- Line for a CEO: "Your AI value is capped by how fast your organisation can absorb change. Akka raises that cap."
- Demos: the reason behind any line of generated code; a replay before release; a broken promise caught with both histories shown; a live schema change under traffic; a CVE patched across everything the platform owns.
```
