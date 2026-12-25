# akka.io SEO audit — 2026-08-05

Scope: every page object in HubSpot portal 45500578 (site pages, landing pages, blog
posts), plus the live technical files (`robots.txt`, `sitemap.xml`, `llms.txt`,
`llms-full.txt`) and rendered HTML for twelve representative pages.

Inventory: 402 page objects. 249 are live — 96 site pages, 10 landing pages, 143 blog
posts. 153 are drafts.

---

## 1. The efficiency narrative is on one page

The overview deck carries it. Nothing else does.

| Surface | Efficiency vocabulary |
|---|---|
| `platform/overview` | efficien× 7, cost of intelligence × 2, Jevons × 1, open-weight × 2 |
| `platform/optimize` | open-weight × 6, own your intelligence × 2, cost per × 2 |
| Home page | efficien× 1, in an `<h3>` card labelled "Total Cost" |
| Every other sampled page | 0 |

Across all 249 live pages, "efficien\*" appears in 4 title tags or meta descriptions,
"open-weight" in 0, "economics" in 0, "token" in 1. The words that carry cost weight
appear in the compare-page meta descriptions and in two customer-story titles
(`esdiac`, `yields`).

**`platform/overview` has no meta description and its `<h1>` is the word "Akka".** The
page that argues the whole thesis gives a search engine and an answer engine nothing to
read but the brand name. Same for `platform/sdk` (`<h1>` "Akka SDK") and
`platform/verify` (`<h1>` "Akka Verify").

The live `llms.txt` and `llms-full.txt` still run the retired four-dimension framing
(Never Fail / Self-Governing / Self-Improving / For Every Team) that this repo replaced
on 2026-07-12. `llms-full.txt` is 18 KB behind a redirect to
`/hubfs/AI-1st%20llms-full.txt`; the repo's current file is 1.5 MB. Neither live file
contains "efficien", "open-weight", "Jevons" or "own your intelligence".

Three blog posts mention efficiency in their titles. All three are about the 2024 Akka
24.05 open-source release, so they rank the brand against the wrong subject.

## 2. Indexation of content that should not be indexed

**Nine `blog-preview/*` site pages are live and duplicate published blog posts
verbatim**, title for title:

```
/blog-preview/active-active                         /blog/active-active
/blog-preview/agentic-ai-tools                      /blog/agentic-ai-tools
/blog-preview/agentic-systems-distributed           /blog/agentic-systems-are-distributed-systems
/blog-preview/ai-orchestration-tools                /blog/ai-orchestration-tools
/blog-preview/announcing-akkas-agentic-ai-release   /blog/announcing-akkas-agentic-ai-release
/blog-preview/benchmarking-database-sharding-in-akka  /blog/benchmarking-database-sharding-in-akka
/blog-preview/cell-based-architectures-and-akka     /blog/cell-based-architectures-and-akka
/blog-preview/get-productive-with-akka-streams      /blog/get-productive-with-akka-streams
/blog-preview/adopting-agentic-ai-systems-for-financial-services-applications  /blog/adopting-…
```

Ten of them are listed in `sitemap.xml`. `robots.txt` does not exclude the path. Three
of them use the title as the meta description. Two of the duplicated posts —
`ai-orchestration-tools` and `agentic-ai-tools` — are the two highest-intent commercial
keyword pages on the site, so this is competing directly against the pages worth
ranking.

**Eighteen `akka-performance-benchmark/demo-benchmark-post*` posts are live**, all
carrying the meta description "Demo benchmark post", with titles like
`AWS | 75/25 R/W | 108K TPS | 9ms | $28.72 per 1K TPS`. Nineteen benchmark URLs are in
the sitemap.

**`/akka-blog-staging` is live and in the sitemap.** It renders a blog listing with no
posts and no robots meta tag.

Of 251 sitemap URLs, 30 point at preview, staging or demo content — 12% of what the
site submits for indexing.

## 3. Missing metadata

53 live pages have no meta description. Where they are:

| Group | Pages missing a description |
|---|---|
| `customer-stories/*` | 35 of 35 |
| `industries/*` | 7 of 7 |
| `platform/*` | 3 (overview, sdk, optimize) |
| `legal/*` | 2 |
| `get-started` | 1 |
| `content.akka.io` landing pages | 5 |

The customer stories are the strongest evidence assets on the site and every one of them
ships without a description. Their titles are good (`Swiggy Cuts Order-Dispatch AI
Latency 2x | Akka`), so Google is synthesising the snippet from body copy.

Two live descriptions are defective:

- `platform/verify` — "AI, under controled. Evaluate, enforce, and govern your AI
  agents…". Typo, live.
- `about-us` — "For more than 15 years, we". Truncated at 26 characters, mid-sentence.

## 4. Length

- **53 live pages have title tags over 60 characters.** The compare pages run 67–101.
  `compare/akka-vs-databricks` is 101 characters; Google shows roughly the first 60. The
  shared suffix "A Comparison for Teams Building Production Agentic AI" consumes the
  visible half of every one of the fourteen compare titles, so the SERP shows fourteen
  near-identical results.
- **45 live pages have meta descriptions over 160 characters**, 18 of them over 200.
  `compare/akka-vs-nvidia` is 313.

## 5. Structured data

| Page type | Schema present |
|---|---|
| Compare pages | `TechArticle` + `FAQPage` |
| Home, about-us | `WebPage` only, carrying just an image |
| Customer stories | none |
| Industries | none |
| All five `platform/*` deck pages | none |
| `platform-intro`, `customers` | none |

No `Organization` schema anywhere, so there is no machine-readable statement of what the
company is, its logo, or its sameAs profiles. No `Product`/`SoftwareApplication` for the
four offerings. The customer stories are `CaseStudy`-shaped content with no markup. The
industries pages carry 27 `<h3>`s of regulatory detail each and no `FAQPage`.

The compare pages are the only ones built for answer engines, and they are the ones that
get cited.

## 6. Heading structure

- **The home page has seven `<h1>` elements** and zero `<h2>`. Six of them are customer
  story cards. The real `<h1>` is "Reliable AI for Every Industry".
- `platform-intro` has three `<h1>`s.
- `platform/optimize` has the same `<h1>` twice: "Own Your Intelligence."
- The deck pages give one `<h1>` that is the brand name, then jump to `<h2>`/`<h3>`.

## 7. Thin home page

The home page renders 529 visible words in 77 KB of HTML — a 4.1% text-to-code ratio.
For comparison, `industries/financial-services` renders 1,766 words at 19.6%, and
`platform/overview` renders 2,287 at 16.6%.

## 8. Link and redirect hygiene

- **The header logo on every page links to `/old`, which 301s to `/`.** Every page on
  the site routes its primary home link through a redirect, and the homepage itself
  receives no direct internal link from the header.
- **The mega-menu links `/customer-stories`, which 301s to `/customers`** — a sitewide
  redirect in navigation.
- `/contact` 301s to `/contact-us`; three links use the redirecting form.
- **`/platform` returns 404** while five `/platform/*` children exist.
- Every internal link appends `?hsLang=en`. Canonicals point at the clean URL, so this is
  handled, but it means no internal link on the site matches its own canonical.
- `/customer-stories`, `/blog`, `/akka-performance-benchmark` and twelve
  `/get-started/build/{id}` URLs are in the sitemap without a corresponding page object.

## 9. Social cards

`og:image` is present on the home page and `about-us`. It is absent from the compare
pages, all five platform pages, all customer stories, the industries pages, `customers`
and `platform-intro`. Twitter card type is `summary` (small icon) everywhere except the
home page, which uses `summary_large_image`.

## 10. Off-domain content

`content.akka.io` hosts ten live landing pages, none in a sitemap and five with no meta
description. Two are ungated-quality assets that could rank:
`gartner-hype-cycle-for-cloud-platform-services-2025` and
`white-paper/architects-guide-to-99.9999-application-availability`.

`akka.ai` resolves 200 as its own page rather than redirecting to `akka.io`.

---

## Priority order

**Do first — they cost nothing and stop active harm**

1. Delete or unpublish the nine `blog-preview/*` pages. They are duplicates of live posts.
2. Unpublish the eighteen `demo-benchmark-post*` posts and `/akka-blog-staging`.
3. Add `Disallow: /blog-preview/` and `Disallow: /akka-blog-staging` to `robots.txt` as
   a backstop.
4. Fix "under controled" on `platform/verify` and the truncated `about-us` description.
5. Point the header logo at `/` instead of `/old`, and the mega-menu at `/customers`
   instead of `/customer-stories`.
6. Redirect `/platform` to `/platform/overview`.

**Do next — the positioning gap**

7. Write meta descriptions for the three platform pages, carrying the efficiency claim
   in the first 120 characters. `platform/overview` is the page the whole argument sits
   on and it has none.
8. Replace the deck `<h1>`s. "Akka" and "Akka SDK" are brand strings, not headings.
9. Publish the repo's current `llms.txt` and `llms-full.txt`. The live pair predates the
   efficiency work by three weeks and predates the four-offering restructure by a month,
   and `llms-full.txt` serves 18 KB where the repo has 1.5 MB.
10. Write meta descriptions for the 35 customer stories. The efficiency figures already
    in those pages — Esdiac 65%, Yields 90%, Swiggy 2×, Fox — are the evidence the
    narrative needs and none of it is in a snippet.

**Do after**

11. Shorten the fourteen compare titles so the competitor name lands inside 60
    characters.
12. Trim the 45 over-length descriptions to 155.
13. Add `Organization` schema sitewide and `FAQPage` to the industries pages.
14. Collapse the home page's six card `<h1>`s to `<h3>`.
15. Add `og:image` to the platform, compare, industries and customer-story templates.
16. Decide whether an efficiency pillar page should exist. Nothing on the site targets
    "AI infrastructure cost", "cost per task", "agent token cost" or "open-weight model
    routing", and `platform/overview` is a slide deck rather than a document a search
    engine can rank for those.
