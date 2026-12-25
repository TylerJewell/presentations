# Refresh of the three blog posts AI answers cite

Google's synthesis for "Akka agentic AI platform enterprise" quotes these three
posts and describes the superseded four-component release. The platform pages
are not among the sources it reads. Each post needs a different treatment, because two of them are dated
records and one is evergreen.

| Post | Published | Treatment | Why |
|---|---|---|---|
| `blog/agentic-ai-frameworks` | 2025-08-07 | Rewrite the Akka entry and the close | Presented as "A 2026 guide". Evergreen, so it should say what is true now. |
| `blog/announcing-akkas-agentic-ai-release` | 2025-07-11 | Dated update note only | A release announcement. The record of what shipped in July 2025. |
| `blog/news-akka-introduces-agentic-ai-platform` | 2025-07-08 | Editor's note only, body untouched | A press release with a dateline. `PUBLISHING.md` §7 requires preserving the historical who-did-what record. |

---

## 1. `blog/agentic-ai-frameworks` (id 194056058935)

The paragraph below is the sentence that most shapes what a search synthesis
says about us, and it is read back almost verbatim.

### 1a. Replace the Akka entry's framing paragraphs

**Current**

```html
<p><a href="https://akka.io/">Akka</a> is an enterprise-grade agentic AI platform that provides a comprehensive, integrated solution for building production-ready agentic systems. Built on 15 years of experience powering distributed systems, Akka offers four core components that work seamlessly together: Orchestration, Agents, Memory, and Streaming.</p>
<p>The platform is designed for enterprise-scale performance, providing all necessary components in a single SDK rather than requiring teams to integrate multiple disparate tools.</p>
```

**Replacement**

```html
<p><a href="https://akka.io/">Akka</a> is one offering, the Akka Agentic AI Platform. Four solutions run on it, and each removes a specific cost. Any one of them can be used on its own, and all are delivered through the platform, which supplies the runtime, the evidence record, and the governance model.</p>
<ul>
<li><strong><a href="https://akka.io/platform/sdk">Akka SDK</a> removes infrastructure cost.</strong> Agents, memory, orchestration, streaming, and endpoints run on shared compute inside one runtime. Fox shrank its AI personalization engine from 150,000 cores to 22,000 after porting to Akka.</li>
<li><strong><a href="https://akka.io/platform/specify">Akka Specify</a> removes rework.</strong> Developers and non-developers write plain-language specifications, and every change is verified against them, so code does not drift from spec. Dojo put AI-based merchant onboarding into production in weeks, built by college graduates.</li>
<li><strong><a href="https://akka.io/platform/optimize">Akka Optimize</a> removes token spend.</strong> Akka trains smaller models on your data and routes work to them as they improve. You own the models. Swiggy cut prediction latency from 144ms to 71ms while reducing token consumption 22%.</li>
<li><strong><a href="https://akka.io/platform/verify">Akka Verify</a> removes governance effort.</strong> Risk teams define policies once and the runtime enforces them across every agent, against a corpus of 190 AI regulations and 1,230 controls. Manulife rolled Akka out to 2,000 developers in 6 countries under central risk control.</li>
</ul>
<p>The runtime handles clustering, resilience, failover, scaling, and traffic steering. A team does not provision or operate the seams between an orchestration layer, a memory store, a streaming tier, and a governance stack.</p>
```

The technical bullets that follow (Memory, LLMs supported, Reasoning,
Orchestration and workflows, Architecture types) stay as they are. The bullets
are comparison data and belong in a comparison guide.

### 1b. Replace the closing section

**Current**

```html
When examining the way agentic AIs frameworks contribute core architectural features and capabilities, Akka's feature set includes all of the critical tooling required to build modern agentic AI systems.
```

**Replacement**

```html
<p>Every organization has different requirements, and the comparison above narrows the field. What separates a framework from a platform is what happens after the prototype works: whether durability, scale, failover, and governance are properties of the runtime, or work the team takes on.</p>
<p>On Akka they are properties of the runtime. Agents, memory, orchestration, streaming, and endpoints share one runtime that handles clustering, resilience, failover, and traffic steering, so what it costs to run the system does not grow with each capability added to it. <a href="https://akka.io/efficiency">Efficiency decides which enterprises scale AI</a> sets out that argument, and the <a href="https://akka.io/guides">engineering guides</a> answer the questions that come up once an agent is going to production.</p>
```

### 1c. Replace the meta description

**Current** — opens by telling the reader not to get left behind, which is the
framework-lecture shape, and leads on a statistic about other companies.

```
61% of orgs are building agentic AI. Don't get left behind — compare the top leading frameworks and avoid the 40% failure rate.
```

**Replacement**

```
A comparison of agentic AI frameworks on memory, reasoning, orchestration, security, cost, and infrastructure, and what each one leaves the team to build and operate.
```

---

## 2. `blog/announcing-akkas-agentic-ai-release` (id 192321515086)

Prepend to `postBody`. The 77KB body stays as published: it is the record of
what shipped, and the capabilities it describes still exist.

```html
<p><em>Updated 7 August 2026. This post announced Akka Orchestration, Akka Agents, Akka Memory, and Akka Streaming in July 2025, and is kept as the record of that release. Those capabilities are delivered today through the <a href="https://akka.io/platform/sdk">Akka SDK</a>, one of four solutions on the Akka Agentic AI Platform alongside <a href="https://akka.io/platform/specify">Akka Specify</a>, <a href="https://akka.io/platform/optimize">Akka Optimize</a>, and <a href="https://akka.io/platform/verify">Akka Verify</a>. Each removes a specific cost; <a href="https://akka.io/platform/overview">the platform overview</a> describes how they fit together.</em></p>
```

Also replace the meta description, which serves navigation. The record itself
is the body.

**Current**

```
Introducing Akka Orchestration, Akka Agents, Akka Memory, and Akka Streaming; integrated offerings that deliver 3x the velocity, 1/3rd the compute and any SLA for every agentic system
```

**Replacement**

```
The July 2025 release of Akka Orchestration, Akka Agents, Akka Memory, and Akka Streaming, now delivered through the Akka SDK on the Akka Agentic AI Platform.
```

---

## 3. `blog/news-akka-introduces-agentic-ai-platform` (id 192478734216)

A press release carrying a 14 July 2025 dateline. The body is not edited, and
neither is the meta description: both describe what was announced on that date.
Only a note is added.

```html
<p><em>Editor's note, 7 August 2026. The press release below was issued on 14 July 2025 and is kept as issued. Akka is described today as one platform with four solutions — <a href="https://akka.io/platform/sdk">Akka SDK</a>, <a href="https://akka.io/platform/specify">Akka Specify</a>, <a href="https://akka.io/platform/optimize">Akka Optimize</a>, and <a href="https://akka.io/platform/verify">Akka Verify</a> — each defined by the cost it removes. See <a href="https://akka.io/platform/overview">the platform overview</a>.</em></p>
```

One line in the release reads "Akka, the leader in helping enterprises deliver
distributed systems." That self-description is part of what teaches the search
engines the older category, and it stays, because a press release is a record
of what was said on the day. The note carries the correction instead.

---

## Publishing

`PATCH /cms/v3/blogs/posts/{id}` with `postBody` and `metaDescription`, then
`POST /cms/v3/blogs/posts/{id}/draft/push-live`, which returns 204 with an
empty body. Live pages lag the API by 30 to 60 seconds.
