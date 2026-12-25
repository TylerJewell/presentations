# Probe management over its life: research

Scope: authoring, versioning, ownership, safety, scheduling and health of a catalogue of checks, probes or
monitors. Read against `_brief.md`, `concepts.md` and `build-plan.md` in this folder.

Method and limits: every source below was read on 2026-12-07 with WebFetch. Several vendor pages returned
404 or were not reachable, and those products are listed under "Not verified" rather than described. Where
a page shows no publication date, this file says so. No source in this file is older than 2024 except where
flagged.

## Already in the plan (not re-proposed)

- Per-probe estimates, cache by source hash and probe version (`build-plan.md` C5, C6).
- Shared probe contract with question, effect tag and answer (`concepts.md` Concept 1).
- Approval of exact program bytes, second approver for running systems, copy-only `change` probes (C8).
- "Used by ideas" column and "Describe a probe" (K5).
- Gaps for questions with no probe (C5, `concepts.md` Concept 3).
- Stop one probe or the run, and live signals such as all-same-error (C4, K3).

The items below go beyond that set. Ratings: value to a person running discovery (high, medium, low) and
build size (S, M, L).

## Capabilities

### 1. Halt conditions tied to the target's health

- **What.** A run stops on its own when a measured condition on the system under test crosses a threshold.
- **Who.**
  - AWS Fault Injection Service: a stop condition is a CloudWatch alarm; when it fires, the experiment
    stops and "You cannot resume a stopped experiment." https://docs.aws.amazon.com/fis/latest/userguide/stop-conditions.html (read 2026-12-07; no date shown).
  - Gremlin: Health Checks run "before, during, and after a test." An unhealthy check "immediately halts the
    test and marks it as a failure." https://www.gremlin.com/docs/ (read 2026-12-07; no date shown).
  - LitmusChaos: probes run in modes SoT, EoT, Edge, Continuous and OnChaos; `stopOnFailure` decides whether
    execution halts after a failed probe. https://docs.litmuschaos.io/docs/concepts/probes (read 2026-12-07; no date shown).
- **How.** A health condition is declared before the run. Its check runs before, during and after. The run
  halts with a recorded reason.
- **Inward.** High fit. A live probe sending requests halts when the target's error rate or latency crosses a
  limit, instead of sending 226 requests that all get 404.
- **Outward.** Low fit. Outward probes read sites; the equivalent is a per-host failure limit.
- **Value.** High. **Size.** M.
- **Conflict.** The plan's signals are advisory and stop only on a person's action (K3). A halt condition is
  a new automatic path. It must emit a `stopped` event with a reason, which C4 already defines.

### 2. Pass and fail criteria declared with the probe

- **What.** The probe's pass and fail rule is written as data, before the run, and the verdict is computed
  from it.
- **Who.**
  - k6 thresholds: "If any threshold isn't met, the test finishes with a failed status." Thresholds are
    expressions such as `p(95) < 200`. https://grafana.com/docs/k6/latest/using-k6/thresholds/ (read 2026-12-07; no date shown).
  - dbt tests: `severity: error|warn`, with `error_if` and `warn_if` expressions on the failure count, default
    `!=0`. https://docs.getdbt.com/reference/resource-configs/severity (read 2026-12-07; no date shown).
  - LitmusChaos: a fault's pass criteria are the logical AND of its probes; the result reports
    `probeSuccessPercentage`. https://docs.litmuschaos.io/docs/concepts/probes (read 2026-12-07).
- **How.** Each probe declares its criteria in the program. The answer (answered, partly, not answered) is a
  function of the criteria and the counts, not of whether the program exited.
- **Inward.** High. A live probe declares "answered means a 2xx on at least 90 percent of requests."
- **Outward.** Medium. "Answered" means a stated number of sources read and cited.
- **Value.** High. **Size.** S.
- **Conflict.** None with the plan. It makes the "never Ran" rule testable: the answer rule is written
  down in the program that the person approves.

### 3. Per-target request rate and concurrency caps

- **What.** A global limit on requests per second, parallel hosts and parallel templates, with defaults.
- **Who.** Nuclei: `-rate-limit` caps total requests per second, default 150, and "takes precedence over
  `-bulk-size` and `-concurrency`." `-bulk-size` (hosts in parallel per template) defaults to 25; `-concurrency`
  (templates in parallel) defaults to 25; `-timeout` 10 seconds; `-retries` 1.
  https://docs.projectdiscovery.io/tools/nuclei/running (read 2026-12-07; the page is undated and the flag names
  come from the page as read).
- **How.** The caps are flags with defaults, applied across the run, not per probe.
- **Inward.** High. Live probes send traffic to a running instance, and the plan caps only the number of
  concurrent probes (C4), not the rate to one target.
- **Outward.** Medium. Per-domain rate limits for source fetches.
- **Value.** High. **Size.** S.
- **Conflict.** Extends C4's concurrency cap. The cap should be per target as well as per run.

### 4. Blast radius: a sampled subset of targets

- **What.** A live probe selects `ALL`, `COUNT(n)` or `PERCENT(n)` of the matching targets, chosen at random.
- **Who.** AWS FIS: selection modes `ALL`, `COUNT(n)`, `PERCENT(n)`; targets are identified by IDs, tags or
  filters, and "If no targets are found, the experiment fails."
  https://docs.aws.amazon.com/fis/latest/userguide/targets.html (read 2026-12-07; no date shown).
- **How.** The program names targets with filters and a selection mode. The run records which targets it
  chose, so the answer can cite them.
- **Inward.** High. For a live traffic probe, the default is one instance or one copy, not the whole
  estate. The plan's "copy" rule for `change` probes is the same idea applied to writes.
- **Outward.** Not applicable.
- **Value.** Medium. **Size.** S.
- **Conflict.** None. It extends the plan's `change`-against-copy rule to live reads.

### 5. Store the failing evidence

- **What.** The rows or requests that failed a check are saved in a table each run, and the run replaces
  them.
- **Who.** dbt: `store_failures` writes failing records to a table; "Each run replaces the previous failures
  for that test, including when the test passes with zero failures," in a schema named `{schema}_dbt_test__audit`
  by default. https://docs.getdbt.com/reference/resource-configs/store_failures (read 2026-12-07; no date shown).
- **How.** Failing records go to an artifact that the probe card links to. For a live probe, that is a
  sample of request and response pairs with the status class.
- **Inward.** High. "226 of 226 answered 404" becomes checkable by reading the 226 pairs.
- **Outward.** Medium. The cited passages that the finding depends on.
- **Value.** High. **Size.** S to M. Watch the payload size and redact credentials before saving.
- **Conflict.** The plan's `events.jsonl` holds counts and signals, not payloads (C4). Payload storage needs
  its own bounded file and a redaction rule. This is a new data class.

### 6. Severity and enforcement modes per rule or probe

- **What.** A probe or its signal rules have a mode that decides whether the finding is shown, posted or
  stops the run.
- **Who.** Semgrep policies: each rule has mode Monitor (shown only in the platform), Comment (posted to the
  PR) or Block (exit code 1). A rule in several policies takes the strictest mode.
  https://docs.semgrep.dev/semgrep-code/policies (read 2026-12-07; the page says the legacy policies are
  deprecated and does not show a date).
- **How.** Each signal rule has a mode. Monitor shows it in the console; Block sets the run's answer to
  "not answered" and stops it.
- **Inward.** High for live probes. A 404 signal could be set to block.
- **Outward.** Medium. A "risk" tag could be set to comment in the landscape board.
- **Value.** Medium. **Size.** S.
- **Conflict.** Extends the plan's signals, which are advisory. A blocking signal is a decision about the
  answer and must be shown on the probe card.

### 7. Probe health: noise, fix and ignore rates

- **What.** Per probe or per rule, the rate at which its findings are acted on or dismissed, and a filter for
  noisy rules.
- **Who.** Semgrep: per-rule metrics include "open findings, fix rate, and ignore rate." The ignore rate counts
  findings triaged as ignored or suppressed. A "Minimum count of findings" filter helps find noisy rules that
  "may indicate false positives." https://docs.semgrep.dev/semgrep-code/policies (read 2026-12-07).
- **How.** Count each probe's findings by the person's triage: accepted, dismissed, or ignored with reason.
  A probe whose findings are mostly dismissed is flagged.
- **Inward.** Medium. A passive probe that always finds the same thing across ideas.
- **Outward.** High. Outward sources that keep returning the same non-relevant competitor show as noise.
- **Value.** Medium. **Size.** M.
- **Conflict.** The plan's answers are per idea. This adds a cross-idea record, which the "Used by ideas" column
  starts. It needs a store that outlives one topic.

### 8. Flaky-probe detection across identical inputs

- **What.** The same probe on the same source hash giving different answers marks it flaky.
- **Who.** Not verified from a vendor doc in this pass. Datadog's retry page and Monte Carlo's monitor noise
  pages did not resolve (Datadog retries URL returned a redirect or no content; Monte Carlo docs returned 404
  and a redirect that did not answer). Treat as a common practice, not a sourced product feature.
- **How.** Compare the answer and counts from two runs with the same source hash and probe version. A change
  is a flake, or the source is non-deterministic, and the probe card says which.
- **Inward.** High. Live targets are often non-deterministic; passive probes should not flake.
- **Outward.** High. Search results and page contents change between reads.
- **Value.** Medium. **Size.** S.
- **Conflict.** The cache (C6) hides this for passive probes because a cached answer is reused. Flake detection
  needs `--refresh` runs, which C6 already provides.

### 9. Owner and lifecycle fields on each probe

- **What.** Each probe carries an owner and a lifecycle value, and the catalogue filters on them.
- **Who.**
  - Backstage: `spec.owner` is "an entity reference, typically to a Group or User"; `spec.lifecycle` accepts
    any value, with `experimental`, `production` and `deprecated` as well-known values; "The owner is for
    display only and should not drive automated authorization."
    https://backstage.io/docs/features/software-catalog/descriptor-format/ (read 2026-12-07; no date shown).
  - dbt: `meta` accepts any key-value pairs; `owner` is not a reserved key.
    https://docs.getdbt.com/reference/resource-configs/meta (read 2026-12-07).
- **How.** Owner and lifecycle are metadata, displayed, not used for permissions. The lifecycle values are
  the retirement path in item 10 below.
- **Inward.** High. The person who owns the live system is the second approver in the plan (C8); owner
  metadata records who that is.
- **Outward.** Low to medium. The analyst who approved the probe.
- **Value.** Medium. **Size.** S.
- **Conflict.** The plan requires the system's owner as second approver. Owner metadata must come from that
  approval, not from a free-text field.

### 10. Deprecation and retirement of a probe

- **What.** A probe moves from production to deprecated, is hidden from the plan, and its cached answers
  are marked stale.
- **Who.** Backstage lifecycle values as above. The Backstage page does not describe retirement behaviour.
- **How.** A probe with no run in a set period, or whose version is superseded, is marked stale. A deprecated
  probe is not selected by default in the plan.
- **Inward.** Medium. A probe written for a system that has since changed.
- **Outward.** High. Source sites change, and a probe that has not been read for a year should say so.
- **Value.** Medium. **Size.** S.
- **Conflict.** Probe version and cache key already exist (C6). Retirement adds a status to the same record;
  it does not need a new key.

### 11. Scheduled re-probing of outward sources, with drift

- **What.** Outward probes re-read cited sources on a schedule and report what changed since the read date.
- **Who.**
  - Checkly: monitors "run continuously" from probe locations once deployed with `checkly deploy`.
    https://www.checklyhq.com/docs/cli/ (read 2026-12-07; no date shown; the page does not describe scheduling
    intervals).
  - Grafana Synthetic Monitoring: check alerting for failure, latency threshold, and TLS certificate expiry.
    https://grafana.com/docs/grafana-cloud/testing/synthetic-monitoring/ (read 2026-12-07; no date shown).
- **How.** A scheduled run re-reads the same sources and compares them with the cited copy. A change is
  reported as drift with both read dates.
- **Inward.** Low. A passive read of the same source tree is the cache case.
- **Outward.** High. Competitor pricing and standards text change.
- **Value.** High for outward. **Size.** M to L.
- **Conflict.** The plan says runs happen on a developer's machine through the akka CLI (brief). Scheduling
  needs a service or CI runner, which the plan does not include. This is the largest conflict in this file.

### 12. Re-run on source change, from CI

- **What.** A probe or a set of probes is triggered by a change to its source, not by a person.
- **Who.**
  - Datadog: the CLI runs tests from a pipeline command; a trigger endpoint accepts "up to 100 tests per request,"
    with per-test overrides; tests are selected by tag.
    https://docs.datadoghq.com/synthetics/cicd_integrations/ (read 2026-12-07; no date shown; the page does not
    describe pushing definitions or version history).
  - Checkly: test sessions run in GitHub Actions, GitLab CI and Jenkins. https://www.checklyhq.com/docs/cli/ (read 2026-12-07).
- **How.** A pipeline step runs the probes whose source hash changed and posts the answers.
- **Inward.** High for passive probes: the plan's cache key already names the trigger.
- **Outward.** Low.
- **Value.** Medium. **Size.** M.
- **Conflict.** Same as item 11: a CI runner is a second place where probes run.

### 13. Run and program versions pinned in the answer

- **What.** Each answer records the exact probe version and the pack or tool version it ran with, and a newer
  version does not change an old answer.
- **Who.** CodeQL packs: "Packs without a version use the latest published version," and "A version can be
  pinned exactly or given as a semver range." Pinned versions "can become outdated relative to the CodeQL
  engine." https://docs.github.com/en/code-security/code-scanning/creating-an-advanced-setup-for-code-scanning/customizing-your-advanced-setup-for-code-scanning
  (read 2026-12-07; no date shown; the docs.codeql.com URL did not resolve).
- **How.** The run event `start` records the probe version. The answer records the pack or tool version as
  well as the probe version.
- **Inward.** High. A passive probe answer depends on the parser version.
- **Outward.** Medium. The model and search tool versions.
- **Value.** Medium. **Size.** S.
- **Conflict.** Extends C6's cache key. Partly planned (probe version is already in the key).

### 14. Provenance and signing of probe programs

- **What.** Each approved probe program carries a signature or digest that verifies on load.
- **Who.**
  - Nuclei: template authors sign templates; "Nuclei checks signatures when it loads templates. If a template
    changes after signing, verification fails." Signing uses ECDSA with a `# digest:` line; unsigned code
    templates cannot run. https://docs.projectdiscovery.io/templates/reference/template-signing (read 2026-12-07; no date shown).
  - Sigstore cosign: default keyless signing; a short-lived certificate from Fulcio, with the signing event
    recorded in Rekor, a transparency log. https://docs.sigstore.dev/cosign/signing/overview/ (read 2026-12-07; no date shown).
  - SLSA v1.0 build levels: L1 provenance exists (may be unsigned); L2 hosted build with signed provenance;
    L3 hardened build. https://slsa.dev/spec/v1.0/levels (read 2026-12-07; the page is marked retired and points to v1.2).
- **How.** The approval records a digest of the exact program bytes. The runner checks the digest before
  running. A signature adds a key holder.
- **Inward.** High for live probes against a production-adjacent system; the second approver's approval is
  the signed object.
- **Outward.** Low.
- **Value.** Medium. **Size.** M.
- **Conflict.** The plan already approves exact bytes. A digest satisfies it without keys. Keyless signing
  needs an identity provider and a network call, which conflicts with local-only runs. Recommend a digest first
  and signing later.

### 15. Budgets and hard caps

- **What.** A run has hard limits on requests, tokens and time, and stops at the cap. The plan estimates these
  but does not cap them.
- **Who.** k6: `abortOnFail` stops the test "as soon as the threshold fails," with `delayAbortEval` to avoid
  aborting on early samples. https://grafana.com/docs/k6/latest/using-k6/thresholds/ (read 2026-12-07). AWS FIS sets an account quota on stop
  conditions (the quota figure is not read). No vendor source for a dollar or token budget was found in this pass.
- **How.** A budget is a threshold on a counter (requests, tokens, elapsed time). Reaching it stops the probe
  with reason "budget."
- **Inward.** High. A live probe sent 226 requests; a cap of 100 would have stopped it.
- **Outward.** High. Token spend is the outward cost.
- **Value.** High. **Size.** S.
- **Conflict.** The plan says never dollars. A token and request cap is allowed; a dollar cap is not.

## Not verified in this pass

- Soda checks (docs.soda.io pages returned 404), Great Expectations (docs.gx.io did not resolve; docs.greatexpectations.io
  described only the introduction page), Monte Carlo (404 and redirect), Port scorecards, OpsLevel rubrics
  (404), Cortex scorecards (404), Steadybit (no safety content on the page read; `llms.txt` was suggested and
  not fetched), Checkly retries (redirect not followed).
- The Backstage tech-insights plugin README was not reached; the repository page names "facts" and "checks"
  without mechanics.
- Gremlin blast radius: the page read did not describe target percentage.

## Ranked: the 10 capabilities to build first beyond the plan

1. **Budgets and hard caps** (item 15): stop a run at a request, token or time limit; S.
2. **Per-target rate and concurrency caps** (item 3): a limit per host, not only per run; S.
3. **Pass and fail criteria declared with the probe** (item 2): the answer rule is part of the approved program; S.
4. **Halt on target health** (item 1): a live probe stops on an error-rate or latency condition; M.
5. **Stored failing evidence** (item 5): keep the failing request and response samples, redacted; S to M.
6. **Blast radius for live probes** (item 4): run against one sampled instance or copy by default; S.
7. **Probe health record across ideas** (item 7): fix, dismiss and ignore rates for each probe; M.
8. **Flake detection on identical inputs** (item 8): the same source hash giving different answers; S.
9. **Owner and lifecycle fields** (item 9): owner from the second approval, lifecycle drives the default plan; S.
10. **Provenance as a digest of the approved bytes** (item 14): verify before running, no keys; M.

Items 11 to 12 (scheduled and CI re-probing of outward sources) have high value but conflict with the local-only
runtime in the plan. Raise them as a decision for Tyler before design, not as a build item.

## Conflicts with the plan, summarised

- Signals are advisory and stop only on a person's action. Items 1 and 6 make a signal stop or block a run.
- The plan's events hold counts, not payloads. Item 5 adds a payload store with redaction.
- The plan runs only on a developer's machine. Items 11 and 12 need a scheduled or CI runner.
- The plan says never dollars. Item 15 uses requests, tokens and time only.
- The cache key already holds the probe version. Item 13 extends it with tool and pack versions.
