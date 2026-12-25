# Stage 4: Proof of equivalence

Status: research draft, 2026-12-07, revised after primary-source checks. Sources are marked by how they were read. The vista-akka formal files were read in full, and the three parity data files were read as JSON. Most web pages were read as search-result summaries or as fetch summaries. The CACM article, the SR 11-7 letter, the FoundationDB paper and the TigerBeetle VOPR docs page could not be read in full; Section 9 lists each one. Anything from memory is marked "unverified".

## 1. Summary

Proof of equivalence is the evidence that a new system answers the same way as the old one for the inputs that matter, and that the remaining differences are understood. No single technique gives it. A characterization suite records what the old system does. Differential comparison and live shadow traffic measure how often the new system differs. Noise classification separates real differences from non-determinism. Held-out inputs test whether the rebuild generalizes or only matches the inputs it was built against. Formal models check the cutover and rollback protocol, which tests cannot exercise exhaustively.

The reference implementation (vista-akka) uses most of these. Its formal work is narrower than its summary suggests. The TLA+ model checks safety of the mode protocol for three writes and two stores. It does not check liveness, the outage during a fenced drain, or the link to the Go proxy. The Lean file proves that a list-based invariant holds across steps of the same model. Its other three theorems concern allergy checks, an SSN regex and a graduation rule that assumes its own evidence. Its parity figures, checked against the repository's data files, are 2,424 of 2,437 deterministic read RPCs at zero diff (99.5%), 2,424 of 2,482 live-callable RPCs at zero diff (97.7%, with the 45 non-deterministic or harness RPCs counted as not passing), and 230 of 252 held-out scenarios across 69 packages (91.3%). The data files give counts but no confidence intervals. Section 2.4 has the details.

For Specify, the existing pieces cover much of the scaffolding: comparison probes (answers, stream-cut), fixtures record and replay, a determinism probe, a clock probe, a mutation probe, and exit conditions with attest and sign-off. The gaps are statistical acceptance (sample size and confidence bounds on mismatch rate), a classified-difference record with versioned normalization rules, a held-out split enforced against the build agent, a parameterized cutover model with a negative control, trace validation of router logs against that model, and a rollback drill recorded as evidence. The migration service needs per-capability parity evidence in a form it can read and gate on.

## 2. What the reference formal work proves and does not prove

### 2.1 StranglerCutover.tla (read in full)

The module models four modes (LEGACY, SHADOW, CUTOVER, ROLLBACK_FENCE), two stores (vistaStore, akkaStore), a set of committed writes, a legacy outage flag, and a rollback-verified flag. It defines three safety invariants and one type invariant.

What it proves, when TLC finds no violation for the configured constants:

- `NoLostCommittedWrite`: every committed write is in the active store (vistaStore in LEGACY and SHADOW, akkaStore in CUTOVER and ROLLBACK_FENCE).
- `NoSplitBrainPrimary`: SHADOW keeps the two stores equal, CUTOVER keeps vistaStore a subset of akkaStore, and the fence keeps both subset conditions.
- `RollbackRestoresZeroDiff`: after a verified rollback, the stores are equal and every committed write is in vistaStore.

What it does not prove, from reading the module:

- **No liveness.** The `Spec` formula is `Init /\ [][Next]_vars` with no fairness condition, and the .cfg files list no PROPERTY lines. The model does not show that a rollback or a promotion ever completes.
- **The outage is not modeled during the fence or the drain.** `ToggleVistaOutage` is enabled only in CUTOVER, and `EnterRollbackFence` requires `vistaUp = TRUE`. The model therefore never explores a MUMPS outage during `DrainWriteToVista`, which is the case the fence exists for in practice.
- **Outage during SHADOW is not modeled.** `ShadowWrite` and `SyncVistaToAkka` are disabled when `vistaUp` is FALSE. Writes stall. The model has no failure path for a dual write where one store accepts and the other does not.
- **Dual write is atomic.** `ShadowWrite` changes both stores in one step. The brief records this; the module confirms it.
- **One global mode.** The proxy keeps a mode per package (brief and repository README). The model has one `mode` variable. Per-package interaction is not checked.
- **Negative control.** `StranglerCutover_UnfencedBug.cfg` sets `UseRollbackFence = FALSE` and `Writes = {w1, w2}`. The unfenced action `UnfencedRollbackBug` moves CUTOVER directly to LEGACY or SHADOW. With a CutoverWrite before the flip, `NoLostCommittedWrite` and `RollbackRestoresZeroDiff` should both fail. The brief reports that TLC catches this. This review did not run TLC, so that claim is unverified here. Running the config is a one-line check.
- **Size.** Three writes and two stores is a small state space. The brief reports 132 states; that figure is also unverified here.

### 2.2 StranglerCutover.cfg and the negative-control config (read in full)

The positive config checks `TypeOK`, `NoLostCommittedWrite`, `NoSplitBrainPrimary` and `RollbackRestoresZeroDiff` with `Writes = {w1, w2, w3}` and `UseRollbackFence = TRUE`. The negative config uses two writes and no fence. Neither config lists a liveness property, a symmetry set or a state constraint. The model is therefore checked exhaustively for its small constants, and nothing is said about larger ones.

### 2.4 Reported parity figures (read from repository data files)

Files read through the GitHub API: `docs/data/hybrid_parity_report.json` (generated 2026-12-05), `docs/data/nondet_classification.json`, and `docs/data/heldout_generalization_report.json` (generated 2026-12-05). Nothing was saved locally.

- **99.5% (deterministic reads).** `deterministic_read_0diff` 2,424 over `deterministic_read_denominator` 2,437. That is 99.47%, reported as 99.5. Thirteen deterministic read RPCs remain (`deterministic_read_remaining`). The 2,437 excludes the 45 RPCs in `excluded_nondet_or_harness_count`.
- **97.7% (all live-callable).** `total_live_callable_pct` 97.7, which is 2,424 over `live_callable_total` 2,482. The file's own key for this figure is `combined_zero_ydb_0diff` / `combined_zero_ydb_pct`. The brief's word "raw" does not appear in the data file. The 2,424 zero-diff RPCs are exactly the deterministic zero-diff set, so no non-deterministic RPC passes. The 58 remaining diffs are 13 deterministic plus 45 non-deterministic or harness.
- **Non-deterministic classification (45).** Categories: OS host-file spool 6, OS process ID or symbol table 11, OS TaskMan 9, wall clock 5, Oracle mutation drift on live OK 5, YottaDB runtime error 2, write mutation or session 7. The categories sum to 45.
- **Blind first round.** `blind_round0_0diff` 888 of 2,482, reported as 36%. The file does not say how this round differs from the repaired run.
- **91.3% (held-out).** `total_heldout_0diff` 230 over `total_heldout_tested` 252, which is 91.27%. Tier 1 accounts for 164 zero-diff (65.1%) and tier 2 tail shim for 66 (26.2%). The unit is a scenario (for example "Empty Args" or "DFN=999999 (Boundary)") across 69 packages, not a per-RPC count. The file has `zero_repair_enforced` and `zero_yottadb_on_akka` set to true. The file contains no description of the split, and nothing in it shows that the held-out cases are unseen patients. The brief's phrase "unseen patients" is unverified.
- **Denominator consequence.** The held-out sample is 252 scenarios, so its 95% interval is wide. For 22 failures in 252 scenarios, a Wilson interval gives about 5.8% to 12.9% failing, and an exact Clopper-Pearson interval is slightly wider. These intervals are computed here from the counts and are not in the file.

### 2.3 VistaAkkaSafety.lean (read in full; no `sorry` found)

The file has four theorems. They cover different things and should not be read as one result.

1. `fenced_cutover_and_rollback_preserves_writes`. This proves that the invariant `StranglerInvariant` holds for every reachable state, which gives that every committed write is in the active store. It is the same safety claim as `NoLostCommittedWrite`, restated over an inductive relation with no outage, no bounded constants and no `RollbackRestoresZeroDiff`. The Lean model is a second model. Nothing links it to the TLA+ module, and no refinement proof relates them.
2. `cross_agency_allergy_safety_monotonic` and `cross_agency_warfarin_nsaid_monotonic`. These prove that adding records to a chart cannot turn a block into an allow in `evaluateOrder`. The result holds by construction of `List.any`. It says nothing about whether the rules are clinically correct. The first theorem's conjunction `= .block ∧ ≠ .allow` repeats one fact.
3. `phi_guardrail_blocks_raw_ssn` and `phi_guardrail_blocks_bare_9digit_ssn`. These prove that the guard rejects a prompt containing a dashed `DDD-DD-DDDD` or bare nine-digit run. A prompt with spaces, a split number or another identifier passes. The theorem proves a pattern match, not PHI protection.
4. `self_shrinking_graduation_sound`. This proves that moving an RPC from the shim to the idiomatic implementation preserves every input-output pair, given the hypothesis `hZeroDiff : ∀ x, tier1Impl target x = tier2Shim target x`. That hypothesis quantifies over all inputs. Testing cannot establish it. The theorem is correct as a conditional, and the evidence for the hypothesis has to come from the parity suite. The theorem does not supply that evidence.

Two general points. First, the Lean and TLA+ models are separate artifacts, so the Lean result does not check the TLA+ result. Second, the proofs cover the models. They do not cover the Go proxy, the Akka entities, the PostgreSQL journal or the YottaDB writes.

## 3. Techniques

Each section gives what the technique is, when to use it and when not, preconditions, failure modes, evidence that it works, examples, and where it lives (new system, Akka platform, or customer operations).

### 3.1 Characterization tests and golden master

**What.** Michael Feathers' term (unverified; from *Working Effectively with Legacy Code*, 2004). A characterization test records what the existing code does for chosen inputs, whether or not that is correct. A golden master stores the full output for a large input set and fails when any output changes.

**When.** Before changing legacy code, and whenever no specification exists. This is the usual first step for an undocumented system, because the old system is the only specification.

**When not.** When the old system's behaviour depends on state that cannot be reproduced from recorded inputs. Golden masters over non-deterministic output produce noise, not signal.

**Preconditions.** A way to drive the old system with inputs (a traffic recorder, a test harness, or a replay of production requests). A way to capture outputs. Sanitized inputs, because recorded production data contains personal data.

**Failure modes.** Golden files that are regenerated whenever they fail, so they stop testing anything. Captured outputs that include clocks, IDs or ordering that varies (see 3.6). A suite that records only happy paths.

**Evidence.** Count of recorded cases per RPC, endpoint or transaction type, with the coverage numbers from 3.8. Fixture hash stored with the run. The rate at which the golden master changes without a corresponding approved change.

**Examples.** Feathers (book, unverified). The brief's reference implementation records 2,482 RPCs against the old system (repository README, as summarized in the brief; not read directly in this pass).

**Location.** Recording requires access to the old system. That is customer operations' side. Replay against the new system is Specify's side (`akka specify fixtures replay`).

### 3.2 Approval testing

**What.** A test writes its actual output to a file, and a reviewer approves the file once. Later runs compare against the approved file. Approval Tests (Llewellyn Falco and others, unverified) is the common library name.

**When.** Outputs that are large, structured or easier to read as a file than as an assertion, such as reports, rendered documents and API response bodies.

**When not.** When approvals are granted without reading them, which is the usual failure. Approval becomes a rubber stamp at volume.

**Preconditions.** A diff tool and a review step. Approved files are versioned.

**Failure modes.** Approval fatigue. Approved files that encode a bug and are then treated as correct. Approved files that drift because normalization is applied to the actual output but not the approved one.

**Evidence.** Number of approvals per change, with reviewer identity. Ratio of approvals to rejections. Approvals that reverse later.

**Location.** Same as 3.1. The approval workflow itself is a sign-off exit condition, which Specify has (attest and signoff).

### 3.3 Record and replay

**What.** Capture real or synthetic requests and responses from the old system, then replay the requests against the new system and compare. Specify's `traffic` probe and `fixtures replay` fit this pattern.

**When.** When production traffic is the best description of the workload and the old system can be recorded without changing its behaviour.

**When not.** When recording adds latency, changes state or exposes data that cannot leave the old system. Replaying write requests against a system with side effects changes its state, so the replay must run against a copy.

**Preconditions.** Recording at a point the old system's operators control (a proxy, a capture role, a log tap). A replay target that is isolated from production. Data scrubbed of personal data before storage.

**Failure modes.** Replays that are order-dependent and fail because the recorded session state is missing. Recorded requests that refer to IDs generated by the old system. Replays that succeed only because the target is a different system with the same name.

**Evidence.** Replay pass rate by capability with the normalization version. Count of recorded interactions that could not be replayed, and why.

**Location.** Recording is customer operations (traffic in front of the old system, which the brief lists as their responsibility). Replay and storage of scrubbed fixtures is in Specify.

### 3.4 Differential testing (Twitter Diffy, GitHub Scientist)

**What.** Run the old and new implementations on the same input and compare outputs. Twitter Diffy did this with live traffic: it sent each request to the old and new services and to a "noise" copy of the old service, then reported differences that the noise copy did not explain (Twitter engineering blog, read as search summary). GitHub Scientist runs the old code path and the candidate path together, returns the old result, and records mismatches (GitHub engineering blog, read as search summary).

**When.** When both implementations can run on the same input and the cost of running both is acceptable. Scientist was used for read operations at GitHub. Its author states it is not meant for code with side effects.

**When not.** Write paths, unless the new side runs against an isolated store. Paths where the candidate's latency matters.

**Preconditions.** A way to run both. A comparison function. A noise baseline: Diffy's approach runs the old system against itself to find differences that are not caused by the change.

**Failure modes.** A comparison that misses structural differences. Scientist's published caveat: it adds latency and needs careful use on side effects. Diffy's repository is archived (owner-archived 2020-07-02, per search summary), so it should not be adopted as a dependency. Its method is what matters.

**Evidence.** Mismatch rate per endpoint, classified (3.6). Noise-baseline mismatch rate, which sets the floor.

**Location.** Comparison can run inside the router or as a probe. For Specify, `comparison` probes (answers and stream-cut) are the equivalent.

### 3.5 Live shadow comparison and N-version comparison

**What.** Shadow mode sends production traffic to the old and new systems, returns the old answer to the user, and logs differences. N-version comparison runs more than two implementations and compares outputs by vote or pairwise comparison. The reference implementation's SHADOW mode is the first kind: both answer, the diff is logged, the old answer is returned.

**When.** When the old system must stay authoritative and the new system must prove itself on real inputs. N-version is useful when the implementations are independent (for example, two teams built them) and disagreement is informative.

**When not.** When shadow traffic changes the state of an external party (an insurer, a payment network). Shadow reads are safe. Shadow writes need a copy.

**Preconditions.** A router that can fork a request. A policy for which side's answer is returned. A store for diffs. Decisions about who sees diffs, since diffs contain personal data.

**Failure modes.** Shadow path errors that affect latency or the primary answer. Diffs that accumulate faster than they are classified. Shadow comparisons that look clean because both sides failed in the same way.

**Evidence.** Mismatch count and rate per capability, with the sample size and window (see 3.13). Share of diffs classified as known noise. Count of unclassified diffs (must be zero for a gate).

**Location.** The router and diff store are new-system components. Whether traffic reaches the router first is a customer-operations prerequisite (edge or load balancer), which the migration service detects.

### 3.6 Noise: non-determinism, normalization and classification

**What.** Outputs differ for reasons that are not behaviour. Common sources: clocks and timestamps, generated IDs and sequence numbers, process IDs, unordered collections, floating-point rounding, locale and time zone formatting, and scheduler effects. Normalization rewrites both outputs to a canonical form before comparison. Classification labels each remaining difference with a reason.

**When.** Always, once two systems are compared. The reference implementation excludes 45 non-deterministic or harness RPCs from its 99.5% denominator and counts them as not passing in its 97.7% figure. The classification file groups them as OS spool or host-file errors (6), OS process ID or symbol table (11), TaskMan (9), wall clock (5), Oracle mutation drift (5), YottaDB runtime error (2), and write mutation or session (7) (`nondet_classification.json`).

**When not.** Never skip it. Without it, the mismatch rate measures noise.

**Preconditions.** A list of the non-determinism sources per capability, found by running the same input twice against each side (the determinism probe). Versioned normalization rules. A classification vocabulary.

**Failure modes.**
- Normalization that hides real differences. A rule that replaces every timestamp with a token also hides a timestamp that is wrong.
- Rules added after seeing a diff. Each new rule raises the pass rate. Without a record of which diffs a rule was added for, the pass rate measures tuning, not equivalence.
- Floating-point comparison with an exact-equality test. Use a stated tolerance and document it.
- Ordering. An unordered collection must be sorted on a declared key, and the key must be part of the contract.
- Locale and time zone. Output that varies by server locale looks like a regression.

**Evidence.** Per capability: count of diffs by class, count of diffs by normalization rule, count of unclassified diffs, and the version of the rule set used. Each class has a stated reason and an owner. Rule additions are recorded with the diffs they cover.

**Classification rules I would apply** (proposal, not an existing practice in the cited sources):

- Class A, behaviour difference: must be fixed or accepted by a named owner. Blocks the gate.
- Class B, deterministic noise removed by a normalization rule: counted, not blocking.
- Class C, non-deterministic in the old system: compared as a range or distribution, or excluded with a written reason. Blocks if the range is violated.
- Class D, old-system defect: the new behaviour is correct and the old is not. Requires sign-off by the person who owns the old system's behaviour.
- Unclassified: blocks the gate.

**Location.** Determinism and clock probes and normalization inside the probe contract are new-system or plugin components. Classification decisions are sign-off items.

### 3.7 Held-out sets and overfitting

**What.** A held-out set is input that the build process never saw. The build process here includes an AI agent that reads the old system's behaviour and writes the new one. An agent that sees all recorded cases can make the new system match them without matching the behaviour underneath. The reference implementation reports 99.5% on deterministic RPCs and 91.3% (230 of 252 scenarios) on a held-out set. The held-out file describes its cases as scenarios such as empty arguments and boundary identifiers, and does not describe how the split was made. That gap is the signal this section is about.

**When.** Whenever the build process has read the examples it is later tested against, which is always when an agent is involved.

**When not.** Only when the input space is small enough to enumerate completely. Even then, held-out cases test the claim that enumeration was complete.

**Preconditions.** A split of recorded fixtures into build and test sets, fixed before build starts. Enforcement: the build agent cannot read the test set. Records of which fixtures were visible at which build step.

**Failure modes.**
- Split leakage. Recorded sessions share patients, tenants or sequence state. A split by request still leaks through shared records.
- Distribution shift. The held-out set is drawn from the same window as the build set and misses rare cases.
- Mutation of inputs. Held-out inputs that differ from build inputs only in values the code never reads prove little. Mutating fields that matter (boundary values, missing fields, reordered lists) tests the logic.
- Gap reporting. A held-out rate far below the build rate indicates that the build fitted the examples. The reference's 91.3% against 99.5% is that pattern. Reporting the gap without a sample size does not say how large it is.

**Evidence.** Build-set and held-out pass rates reported side by side, with sample sizes and confidence intervals (3.13). The held-out set is used once for the gate, and the number of times it has been viewed is recorded.

**Location.** The split and the visibility log are new-system or plugin components. The agent's read access is a Specify configuration. The gate is an exit condition.

### 3.8 Coverage of the old system's behaviour

**What.** Coverage answers which parts of the old system the parity suite exercised. There are two measures. Route or RPC coverage counts which entry points were called. Branch coverage counts which branches of the legacy code ran. The second is hard to measure for legacy code. Coverage tools for MUMPS and for COBOL exist in limited form (unverified). The practical measure is coverage of entry points, data states and error paths recorded from traffic.

**When.** Before stating that equivalence holds for a capability. Without coverage, the mismatch rate describes only the inputs that were tested.

**When not.** Branch coverage is rarely practical for legacy code. Do not require a percentage the tooling cannot produce.

**Preconditions.** A list of entry points for the capability. A way to tag recorded cases with the entry point and the data state. For branch coverage, instrumentation of the old system, which needs the customer's agreement and may not be available.

**Failure modes.** Coverage reported as percentage of entry points while the high-risk paths (error handling, rarely used options, date boundaries) are not exercised. Coverage computed on recorded traffic that repeats the same common path.

**Evidence.** Entry points exercised out of entry points listed. Count of cases per entry point. Count of recorded error responses by type. Where instrumentation is available: branch counts for the capability's modules.

**Location.** The entry-point list comes from the discovery `surface` and `coverage` probes (per the brief). Instrumentation is customer operations.

### 3.9 Boundary and adverse cases

**What.** Cases at the edges of valid input (empty, maximum length, zero, negative, date boundaries, leap days, time zones, unicode) and cases where the system must refuse or fail (malformed input, timeouts, duplicate submissions, partial writes). Specify's `adverse` probe covers this category.

**When.** For every capability. Boundary cases are where legacy systems have undocumented behaviour, and where the new system is most likely to differ.

**When not.** Adverse cases that could cause real effects on the old system, such as forcing a timeout on a live database. Run those against a copy.

**Preconditions.** A list of boundaries per input field, from the data dictionary or the recorded traffic. A test environment that can produce faults.

**Failure modes.** Boundary lists built from the new system's assumptions instead of the old system's behaviour. Adverse cases that the old system rejects in one way and the new system in another, which is a difference that matters for clients even when both reject.

**Evidence.** Count of boundary cases per field and the result on each side. Count of adverse cases with the same error class on both sides.

**Location.** Cases are new-system fixtures. Injecting faults into the old system is customer operations.

### 3.10 Property-based and metamorphic testing

**What.** Property-based testing generates many inputs from a description and checks a property of the output. QuickCheck (Claessen and Hughes, 2000, unverified from memory) is the origin. Hypothesis (Python) and jqwik (Java) are current libraries. Metamorphic testing checks a relation between outputs of related inputs when the exact output is unknown. For example, a sum of two lists equals the sum of the reversed lists, or a filtered result is a subset of the unfiltered result.

Search results give Hypothesis as the largest Python property-based library, used by about 4% of Python users (academic study, read as search summary). That figure is a usage share and not a quality claim.

**When.** For properties that hold on the old system and that the new one must keep: idempotency of repeated submissions, monotonicity of the allergy check (the Lean result is an example of a property that could also be tested), commutation of independent updates, round-trip encoding.

**When not.** When the property is only true on the happy path. Metamorphic relations taken from the new system's assumptions test the new system against itself.

**Preconditions.** Properties written from the old system's behaviour, confirmed by running it. Generators that produce valid inputs for the domain.

**Failure modes.** Properties that are trivially true. Generators that never produce the interesting cases. Shrinking that produces a minimal case that is not representative.

**Evidence.** Count of properties per capability. Number of generated cases run. Counterexamples found and their disposition.

**Location.** Tests are new-system code or Specify-generated checks. Properties derived from old-system runs are plugin work.

### 3.11 Mutation testing as a test-strength check

**What.** Mutation testing changes the code under test in small ways (a flipped comparison, a removed branch) and checks whether the test suite fails. A suite that passes on a mutant is weak at that point. Tools: PIT for Java and Stryker for JavaScript and .NET (unverified from memory; the search did not return these). Specify's `mutation` probe is the equivalent for the parity suite.

**When.** After the parity suite passes, to check that it would catch a change. This is the test of whether the equivalence evidence is strong.

**When not.** When the mutants are not representative of the defects the migration is likely to hit. Mutants that only change formatting raise the score without testing anything.

**Preconditions.** A parity suite that runs in minutes, not hours. A way to run it against a mutated build of the new system.

**Failure modes.** Equivalent mutants (behaviourally identical) that count as survivors. Score used as a target, which encourages assertions that check nothing.

**Evidence.** Mutation score per capability with the mutant operators used. Survivors listed and dispositioned.

**Location.** Specify's mutation probe (`confidence` group). The mutant run is new-system work.

### 3.12 Formal methods for the cutover protocol

This section covers formal methods for the cutover protocol, not for the business logic, which tests cover.

**TLA+ and PlusCal.** TLA+ specifies a system as states and actions and checks invariants and temporal properties with TLC (explicit-state model checker). PlusCal is a pseudocode front end that translates to TLA+.

Industry use, as read in search summaries:
- Amazon Web Services: Newcombe et al., "How Amazon Web Services Uses Formal Methods," CACM 2015. The full-text page returned HTTP 403 and the PDF mirror returned only image and metadata, so the article was not read in full. Per a search summary (unverified against the text): seven teams and ten systems at the time; a specification does not verify the implementation; PlusCal was more productive for some engineers. The 2025 CACM follow-up by Brooker and Desai (search summary) reports that AWS moved toward semi-formal methods and property-based testing as TLA+ adoption proved hard.
- AWS S3 strong consistency: P, a state-machine language, was used to model the core distributed protocols (P case study page, read; it does not mention TLA+ or give a reason for choosing P). A search summary attributes the choice to engineers struggling with TLA+; that reason is unverified.
- MongoDB: TLA+ specs for replication, with conformance checking in which C++ server logs are translated to a TLA+ trace and checked for permitted behaviour (MongoDB engineering blog; VLDB 2020 "eXtreme Modelling" paper, arXiv:2006.00915; search summaries).
- Azure Cosmos DB: a smaller TLA+ model covering user-observable behaviour, used to find documentation issues and explain an outage (arXiv 2022 paper; search summary).
- Datadog: no search result. Not verified.

**Apalache.** A symbolic TLA+ model checker that translates to SMT (Z3). It is faster than TLC on some large-state examples and slower on others (Konnov et al., OOPSLA 2019; search summary). TLAPS is the interactive TLA+ proof system (search summary).

**Alloy.** A relational modeling language with a bounded SAT-based analyzer. Used for structural properties such as ownership and reference graphs. Not searched in this pass.

**Lean, Coq, Isabelle.** Interactive theorem provers. They prove properties of a definition, which can be a model of a system. The Lean file here is an example. Proofs are as strong as the definitions. They are expensive to maintain as the system changes.

**Model-based testing and trace validation.** The link between a model and the implementation is the weakest point in any formal argument. Trace validation records events from the implementation, converts them to the model's vocabulary, and checks that the trace is a behaviour the model allows. Search summaries describe a method that reduces trace validation to constrained model checking with TLC (arXiv 2404.16075, Lorraine/Inria and Microsoft Research) and reports adoption in the CCF and etcd projects. The same summaries say conformance checking is unsound: a trace that passes does not prove the implementation has no other behaviours. The Modelator and Informal Systems tooling was not found in search.

**Deterministic simulation testing.** The FoundationDB simulation paper returned binary PDF content and was not read; its description here comes from search summaries only. The Antithesis page was read (excerpts through a fetch summary): deterministic simulation makes clocks, thread interleaving and randomness controllable, runs tests with multiple seeds so failures reproduce, and lets the harness control fault occurrence. It also describes running ordinary software in a deterministic hypervisor. These are vendor statements. TigerBeetle's VOPR docs page was a redirect and was not read. The TigerBeetle blog post on protocol-aware DST (2026-08-20) was read through a fetch summary. Per that summary, the VOPR replaces storage and network with controllable versions, injects partitions, disk corruption and replica crashes, and reproduces a failure from its seed. The post argues that outside-in tools (Jepsen, deterministic hypervisors) test through user-visible APIs, while the VOPR checks protocol state inside replicas.

**Jepsen-style fault injection.** Black-box testing of distributed data systems under partitions, crashes and clock skew, checking the observed history against a consistency model (Kyle Kingsbury's analyses, jepsen.io; search summary). The brief's reference implementation has no fault injection; its outage is a single toggle.

**What formal methods here would prove and not prove.** A model checked by TLC proves the stated invariants for the stated constants, and only those. It does not prove that the implementation has the same behaviour (see trace validation), that the constants are large enough to expose the bug, or that the protocol makes progress. For a cutover protocol, the important missing properties are:

- Rollback completes under fairness (liveness).
- A fenced drain is safe when the legacy database fails part way through.
- The per-package modes do not interact across packages.
- Shadow dual write with one store failing has a defined result.

**Recommendations for Specify (proposals).**

1. Generate a parameterized cutover and rollback model per capability from a template based on StranglerCutover.tla. Inputs: the capability's modes, its write set size and its outage model.
2. Require a negative-control configuration for each generated model. TLC must fail it. This shows the checker is looking at the property. The reference has this pattern.
3. Add liveness properties under weak fairness for promotion and fenced completion. Check them in the same run.
4. Make model checking an exit condition with the model's hash and the TLC version recorded. A changed protocol invalidates the result.
5. Trace validation of the router's structured logs against the same model. Start with the mode transitions only, which the router controls directly.
6. Keep the Lean proof out of the default path. A proof is worth it for a small core invariant that is expensive to get wrong. It is not a gate for each capability.

### 3.13 Statistical acceptance

**What.** A gate needs a sample size and an interval, not a rate. The question is how many comparisons are needed before a mismatch rate can be bounded.

**Basic calculation (standard result; the rule of three is well known, unverified citation).** With zero mismatches in n independent comparisons, the one-sided 95% upper bound on the true mismatch rate is about 3/n. Exact bound: 1 − 0.05^(1/n).

| Target: upper bound on mismatch rate, 95% | Comparisons needed with zero mismatches |
|---|---|
| 1 in 100 (1%) | about 300 |
| 1 in 1,000 (0.1%) | about 3,000 |
| 1 in 10,000 (0.01%) | about 30,000 |

With observed mismatches, use an exact binomial (Clopper-Pearson) interval. The sample size needed to bound a rate the true rate of which is unknown grows as the observed rate approaches the threshold. For a threshold of 0.1%, observing 1 mismatch in 3,000 gives an upper bound near 0.2%, which fails. The window must be larger.

**Independence.** Requests from one patient, session or tenant are correlated. The effective sample size is the number of independent units. Cluster by patient or session when computing intervals.

**Coverage over time.** Month-end, batch cycles and seasonal input change behaviour. A window must span the cycles the capability runs in, or the bound applies only to the window.

**Per-capability thresholds (proposal).**
- Class A (behaviour) diffs: zero allowed in the gate window, with an upper bound on rate below the threshold.
- Unclassified diffs: zero.
- Class C (non-deterministic) diffs: within the stated range, with the range's violation rate below the threshold.
- Held-out pass rate: a separate threshold with its own interval, set before the window opens.

The threshold values are policy decisions. They belong to the customer's risk owner, not to Specify's defaults. The reference implementation reports no thresholds.

**What auditors and regulators accept (general practice, with the caveats below).**

- FDA: *General Principles of Software Validation* (FDA, final 2002, read as landing page and excerpt; scope is device software under the Quality System regulation). It expects a documented validation plan, traceability from requirements to tests, documented test results with a record of the software version tested, and a change-control process. A later FDA guidance, *Computer Software Assurance for Production and Quality System Software*, is a supplement that the search summary says supersedes section 6 of the 2002 document. Its full text was not read in this pass. Relevance to a clinical system like VistA is for the customer's quality group to determine.
- Banking model risk: the Federal Reserve's SR 11-7 describes outcomes analysis and back-testing with out-of-sample data (read as search summary). The SR 11-7 page could not be retrieved (HTTP 404 at both the supervisionreg and bankinforeg paths), so this pass did not read its text. Whether it is superseded is unresolved. A search summary said a 2026 interagency guidance replaced it, but no primary source for that was found. Do not rely on that statement until the Federal Reserve's supervisory letters index is checked. Parallel-run practice is not described in the SR 11-7 text found; the search summary of a course lesson places parallel runs in the implementation stage. The customer's model risk team should confirm the current guidance.
- NIST SP 800-53 (from memory, unverified): CM-3 configuration change control, CM-4 impact analysis, CA-2 control assessment. A cutover changes production configuration, so these controls apply where the customer's system is in scope.

**Evidence an auditor will ask for (proposal; synthesis of the above).** A test plan with acceptance criteria written before the window opens. Raw results retained unmodified, with the normalization rules as a separate versioned artifact. Traceability from each capability to its tests. Reviewer identity and date for every classification decision and every rule change. Deviations recorded with their disposition. The rollback drill record. Change control on the protocol model and on the thresholds.

### 3.14 Graduated checks after the old system is gone

**What.** Once the old system is switched off, the parity suite cannot run against it. The suite must run against frozen recordings. Specify's `fixtures freeze` and `conditions graduate` rewrite parity auditors to use frozen fixtures, which is the pattern the brief describes.

**When.** At decommission and for any later change to the new system that could alter behaviour.

**When not.** When frozen fixtures do not cover behaviour the new system must keep. Freezing a partial recording gives a false sense of coverage.

**Preconditions.** A frozen fixture set with a hash, the coverage record from 3.8 at freeze time, and an agreed retention period (see Stage 6).

**Failure modes.** Fixtures frozen from the new system's responses instead of the old system's. Fixtures that drift when the new system's normalization changes. Freezing before the held-out set is recorded.

**Evidence.** Fixture hash and count. Coverage at freeze. Pass rate on the frozen set on each release.

**Location.** Specify (fixtures freeze, conditions graduate). Retention is customer policy.

## 4. Mapping to Specify's existing pieces

| Technique | Specify piece (from the brief) | Status |
|---|---|---|
| Characterization / golden master | `traffic` probe records fixtures; `fixtures freeze` | Exists. Missing: golden-file comparison with an approval record. |
| Approval testing | attest, signoff | Exists for sign-off. Missing: approval of individual golden files with a diff view. |
| Record and replay | `traffic` probe; `akka specify fixtures replay <set> --against <url>` | Exists. Missing: request-level state handling for write sequences. |
| Differential testing | `comparison` probes: answers (old vs rebuild), stream-cut (live diff proxy); both need `--rebuild` | Exists. Missing: noise baseline run (old against old). |
| Live shadow comparison | stream-cut probe as live diff proxy | Partial. Missing: router-side shadow with returned-answer policy and diff store. |
| N-version | none | Missing. |
| Noise handling | `determinism` (confidence) and `clock` (behaviour) probes | Exists. Missing: versioned normalization rules and the class vocabulary in 3.6. |
| Held-out sets | `fixtures` records; `fixtures replay` | Partial. Missing: enforced split, visibility log, held-out gate. |
| Coverage of old system | `surface`, `coverage`, `size` (interface) | Exists for entry points. Missing: data-state and error-path coverage tags on fixtures. |
| Boundary and adverse | `adverse` probe | Exists. Missing: per-field boundary list derived from the old system. |
| Property-based / metamorphic | none in Specify; ai-marketplace plugin could generate | Missing. |
| Mutation testing | `mutation` (confidence) probe | Exists. Missing: run against the proxy and the new system together. |
| Formal models | none | Missing. The reference implementation is the only example in the research set. |
| Trace validation | none | Missing. |
| Deterministic simulation | none | Missing. The determinism probe is a precursor. |
| Fault injection | none (`adverse` covers fault classes at the probe level only) | Missing. |
| Statistical acceptance | exit conditions can be a command; no interval logic | Missing. |
| Graduated checks | `fixtures freeze`, `conditions graduate` | Exists. |
| Sign-off and waiver of classified diffs | attest, signoff, waive | Exists. Missing: a diff-class decision record. |

Constraint (brief): live probes speak HTTP only. Non-HTTP protocols (MUMPS RPC, message queues, database writes) need a probe that is external to Specify or an adapter. This limits the parity probes for legacy interfaces that do not speak HTTP.

## 5. Readiness signals for the migration management service

Each prerequisite below is configured outside Akka. The service detects it and reports ready or not ready.

| Prerequisite | Owner | How detected | Ready when |
|---|---|---|---|
| Recording on the old system's inputs (capture role, proxy tap) | Customer operations | Count of recorded interactions per capability in the last hour, compared with the expected rate from the traffic baseline | Recorded count is within the expected range for 24 hours |
| Scrubbed fixtures (no personal data in stored fixtures) | Specify (scrubber) with customer sign-off | Run the scanner on the fixture set; check the scrubber's version and last report | Scanner reports zero findings on the current fixture hash |
| Fixture set frozen before build | Specify | Read the fixture hash and the freeze record | Hash exists and the held-out split is recorded before the build step |
| Router receives production traffic in shadow mode | Customer operations (edge) and Akka (router) | Router's request counter against the edge's counter over five minutes | Ratio within the agreed tolerance |
| Diff store is receiving diffs and is current | Akka (router) | Last diff timestamp and count per capability | Last diff within the interval set for the capability |
| Clock sync on both sides for determinism probes | Customer operations (old) and Akka (new) | Clock offset check against the reference time source | Offset below the tolerance used by the clock probe |
| Old system writes are read-only in the rollback path (for drill) | Customer operations | Drill record and the replay test against a copy | Drill passed within the drill interval |
| Freeze window for cutover | Customer operations | Calendar or change-window record | Window open and not overlapping another change |
| Database grants for reverse sync | Customer operations | Permission probe that issues a read or a no-op write on a test record | Grants present; probe passes |

## 6. Parity evidence per capability

The migration service needs one record per capability, updated from the probes and the router. Fields, with the source of each:

- **Mismatch rate over window**: count of comparisons, count of mismatches, window start and end, interval (Clopper-Pearson) and threshold. Source: router diff store.
- **Held-out pass rate**: count of held-out cases, pass count, interval, threshold, number of views of the held-out set. Source: fixture replay on the held-out set.
- **Classified diffs**: count per class (A, B, C, D, unclassified), rule-set version, reviewer for each class decision. Source: diff store and sign-off records.
- **Model-check status**: model hash, TLC version, configs run, invariants and properties checked, result of the negative control, date. Source: the model-check run's record.
- **Last rollback drill**: date, duration, result, operator, steps completed, and the state of the fenced drain at the end. Source: drill record.
- **Coverage**: entry points exercised out of entry points listed, error-path coverage, data-state coverage tags. Source: fixture set and discovery probes.
- **Mutation score**: score, mutant operators, survivors and their disposition. Source: mutation probe.
- **Fixture freeze state**: hash, count, freeze date, coverage at freeze.

How a capability's stage depends on this record (see Section 7): shadow requires the router and the recording prerequisites. Canary requires the window gate to pass. Cutover requires the held-out gate, the model check and a recent rollback drill. A stale record (older than its interval) reverts the capability to the prior stage.

## 7. Stage states and transitions contributed by this stage

States for one capability, in order. The stages are the brief's lifecycle: this section contributes the states up to decommission entry.

| State | Entry criteria | Exit criteria (to next state) |
|---|---|---|
| P0 Uncharacterized | Capability defined | Fixture set recorded for every entry point listed; coverage record written |
| P1 Characterized | Fixture set recorded and scrubbed; build split recorded | Rebuild passes build-set comparison with diffs classified; held-out set frozen |
| P2 Shadow-measuring | Router in shadow mode; prerequisites for recording and diff store ready | Window open with at least the sample size for the target bound; no unclassified diffs |
| P3 Parity-passed | Window gate passes (interval below threshold for all classes); held-out gate passes; model check passes including negative control | Rollback drill passes within interval; stage transition approved |
| P4 Rollback-drilled | Drill passed; drill record current | Cutover approved and ship steps run (see Stage 5 for the rollback side) |
| P5 Graduated | Old system off or read-only; fixtures frozen with hash | Decommission approved (Stage 6) |

Transitions back to P2 or P1: any unclassified diff in a gate window; a new class A diff in production shadow; a change to the protocol model, the normalization rules or the new system's capability code after the gate was passed.

## 8. Backlog candidates

Each candidate states where it lands. "Proposal" means not an existing Akka feature. Sizes are S, M or L.

**S4-01. Per-capability parity record.** Land: akka/cli (probe output schema) and migration service. Problem: parity results are free text or per-run files, and the migration service cannot gate on them. Proposal: a JSON record with the fields in Section 6, written by the comparison probes and by the router. Acceptance: a record for a capability validates against the schema; the migration service reads it and reports a stage input. Depends on: none. Size: M.

**S4-02. Statistical gate for mismatch rate.** Land: akka/cli (exit-condition type). Problem: exit conditions pass or fail on a command's result, with no interval. Proposal: a gate kind that takes a count, a total, a cluster unit and a threshold, and passes only when the Clopper-Pearson upper bound is below the threshold. Acceptance: a unit test with 0 of 3,000 passes at 0.1% and 0 of 2,999 fails at the same threshold (boundary check to confirm the arithmetic); a case with 1 of 3,000 fails. Depends on: S4-01. Size: S.

**S4-03. Build/held-out split with visibility log.** Land: akka/ai-marketplace plugin (discovery and build workflow) and akka/cli (fixtures). Problem: the build agent can read the full fixture set, so held-out results measure memorization. Proposal: `fixtures split` writes two frozen sets with a hash, and the build step's read access is limited to the build set; the log records every read of the held-out set. Acceptance: a build step that reads a held-out fixture fails the check; the held-out gate reports the number of reads. Depends on: fixtures freeze. Size: M.

**S4-04. Versioned normalization rules and diff classes.** Land: akka/cli (comparison probes). Problem: normalization is ad hoc and rules are added without a record. Proposal: a rules file with a version, each rule with the diff ids it covers, and the class vocabulary from 3.6; a rule addition requires a reviewer. Acceptance: a comparison run reports the rule-set version; a rule with no covering diff is rejected. Depends on: none. Size: M.

**S4-05. Noise baseline run.** Land: akka/cli (comparison probe). Problem: the comparison does not separate noise from change. Proposal: run the old system against a second instance of itself on the same inputs; record the mismatch rate as the noise floor; report new-system diffs above the floor. Acceptance: a run with an identical old-vs-old pair reports zero class A diffs. Depends on: S4-04. Size: S.

**S4-06. Golden-file characterization with approval record.** Land: akka/cli (traffic probe). Problem: recorded responses are stored without an approval step. Proposal: `traffic` writes approved golden files per entry point; a change in a golden file requires an approval record with reviewer and reason. Acceptance: a changed golden file without an approval fails the parity auditor. Depends on: fixtures. Size: M.

**S4-07. Parameterized cutover model generator.** Land: akka/ai-marketplace plugin (generated condition). Problem: each capability's cutover protocol is written by hand, and no model is checked as an exit condition. Proposal: generate a TLA+ module and configs from a template based on StranglerCutover.tla with the capability's modes and write-set size, plus a negative-control config; run TLC as an exit condition. Acceptance: the generated positive config passes; the negative config fails on the seeded bug; both results are recorded with the model hash. Depends on: TLC available in the build environment. Size: L.

**S4-08. Liveness properties for protocol models.** Land: akka/ai-marketplace plugin (template in S4-07). Problem: the reference model checks safety only, so a rollback that never completes passes. Proposal: add weak-fairness liveness properties for promotion and fenced completion; include the outage toggle in the fenced drain. Acceptance: the generated model checks the liveness property and fails on a seeded deadlock. Depends on: S4-07. Size: M.

**S4-09. Router transition log and trace validation.** Land: router (new system component) and migration service (checker). Problem: the router's mode transitions are not checked against the model after the fact. Proposal: the router writes a structured transition log (mode, package, event, timestamp, store counts); a checker replays the log as a trace against the generated model and reports any transition the model does not allow. Acceptance: a seeded illegal transition in a log is reported; a conforming log passes. Depends on: S4-07. Size: L.

**S4-10. Rollback drill as evidence.** Land: Akka platform (new-side execution through a ship step after a yes) and customer operations (old-side steps). Problem: a rollback has not been run against the production configuration. Proposal: a drill procedure that flips the route, runs the fenced drain on a copy, verifies zero diff and records the result; the drill record feeds the migration service. Acceptance: a drill record with the zero-diff check and a date; the migration service marks the drill stale after the interval. Depends on: S4-01, S4-07. Size: M.

**S4-11. Seeded deterministic replay of the new system.** Land: akka/cli (determinism probe) and new system SDK (injectable clock and ID generator). Problem: non-determinism in the new system makes differential failures hard to reproduce. Proposal: the probe runs the new system with a seeded clock and ID source and records the seed; a failing comparison replays from the seed. Acceptance: two runs with one seed produce identical output; a failure replays with the recorded seed. Depends on: determinism probe. Size: M. Note: the SDK change is a platform decision and needs its own design review.

**S4-12. Property tests generated from old-system runs.** Land: akka/ai-marketplace plugin. Problem: properties of the old system (idempotency, commutation) are not checked on the new one. Proposal: derive candidate properties from recorded runs, confirm each against the old system, and generate property tests. Acceptance: each generated property is confirmed on the old system before use; a seeded violation is found. Depends on: fixtures. Size: L.

**S4-13. Fault-injection parity run.** Land: akka/cli (adverse probe extension) and customer operations (fault points in the old system). Problem: the adverse probe covers categories but not partial-write or database-outage cases on the old side. Proposal: a runbook with the faults to inject, executed against a copy of the old system; results compared with the new system's behaviour. Acceptance: each fault has a recorded result on both sides with the same error class. Depends on: S4-06. Size: M.

**S4-14. Mutation run against the proxy.** Land: akka/cli (mutation probe). Problem: the mutation probe targets the new system's code but not the router, where the mode logic lives. Proposal: run the mutation operators against the router's mode code and confirm the parity suite fails on each surviving mutant class. Acceptance: mutation score reported for the router; survivors dispositioned. Depends on: none. Size: S.

**S4-15. Coverage tags on fixtures.** Land: akka/cli (traffic probe). Problem: coverage is counted per entry point only. Proposal: tag each recorded case with entry point, data state and error class; report coverage across the three. Acceptance: coverage report lists each tag and the count; a missing error class is reported. Depends on: fixtures. Size: S.

Count: 15 backlog items (S4-01 to S4-15).

## 9. Sources

Repository data files (read through the GitHub API, not saved locally):
- https://github.com/ahayden04/vista-akka/blob/main/docs/data/hybrid_parity_report.json
- https://github.com/ahayden04/vista-akka/blob/main/docs/data/nondet_classification.json
- https://github.com/ahayden04/vista-akka/blob/main/docs/data/heldout_generalization_report.json

Repository formal files (read in full, via `gh api`):
- https://github.com/ahayden04/vista-akka/tree/main/formal (listing of StranglerCutover.tla, StranglerCutover.cfg, StranglerCutover_UnfencedBug.cfg, VistaAkkaSafety.lean, lakefile.lean, lean-toolchain, lake-manifest.json). The raw files were read through the GitHub API at repos/ahayden04/vista-akka/contents/formal/.
- The reference implementation's parity figures and the rest of the summary come from the brief (repository README). The README itself was not read in this pass.

Web sources (read as search-result summaries, not as full pages, unless noted):
- Newcombe et al., "How Amazon Web Services Uses Formal Methods," CACM 2015: https://cacm.acm.org/magazines/2015/4/184701-how-amazon-web-services-uses-formal-methods/fulltext (summary; full text paywalled; free PDF at https://ilyasergey.net/CS6213/_static/01-intro/aws.pdf, not read).
- Brooker and Desai, CACM follow-up on AWS formal and semi-formal methods, 2025: https://queue.acm.org/detail.cfm?id=3712057 (summary).
- P language case studies, S3 strong consistency: https://p-org.github.io/P/casestudies (summary).
- MongoDB, "Conformance Checking at MongoDB": https://mongodb.com/blog/post/engineering/conformance-checking-at-mongodb-testing-our-code-matches-our-tla-specs (summary).
- Davis et al., "eXtreme Modelling in Practice," VLDB 2020: https://arxiv.org/abs/2006.00915 (summary).
- Azure Cosmos DB TLA+ model, arXiv 2022: https://arxiv.org/pdf/2210.13661.pdf (summary).
- Validating traces of distributed programs against TLA+ specifications, arXiv 2404.16075: https://arxiv.org/pdf/2404.16075 (summary).
- Multi-Grained Specifications for Distributed System Model Checking and Verification, arXiv 2409.14301: https://arxiv.org/pdf/2409.14301 (summary).
- Apalache, Konnov et al., OOPSLA 2019 "TLA+ Model Checking Made Symbolic": https://www.doi.org/10.1145/3360549 (summary); project: https://github.com/apalache-mc/apalache.
- Twitter, "Diffy: testing services without writing tests," 2015: https://blog.twitter.com/2015/diffy-testing-services-without-writing-tests (summary); repository archived: https://github.com/twitter-archive/diffy (summary).
- GitHub, "Scientist: Measure Twice, Cut Once": https://github.blog/2016-02-03/scientist/ (summary).
- Gulzar et al., differential testing study: https://people.cs.vt.edu/~gulzar/assets/pdf/p71-gulzar.pdf (summary only).
- TigerBeetle VOPR documentation: https://docs.tigerbeetle.com/about/vopr (summary).
- Jepsen analyses: https://jepsen.io/analyses (summary).
- Antithesis, deterministic simulation testing: https://antithesis.com/resources/deterministic_simulation_testing/ (vendor page; summary only).
- FDA, *General Principles of Software Validation*, final guidance, 2002-01-11: https://www.fda.gov/regulatory-information/search-fda-guidance-documents/general-principles-software-validation (landing page; full PDF at https://www.hhs.gov/guidance/sites/default/files/hhs-guidance-documents/FDA/General-Principles-of-Software-Validation---Final-Guidance-for-Industry-and-FDA-Staff_0.pdf, not read).
- FDA, *Computer Software Assurance for Production and Quality System Software* (landing page reference only; not read).
- Federal Reserve, SR 11-7: https://www.federalreserve.gov/supervisionreg/srletters/sr1107.htm (HTTP 404 on fetch; not read. The bankinforeg path redirects to the same 404.)
- Jepsen analyses index: https://jepsen.io/analyses (read; lists 34 analyses including TigerBeetle 0.16.11 dated 2025-06-06. The page's method summary was read through a fetch summary).
- Antithesis DST page: https://antithesis.com/resources/deterministic_simulation_testing/ (read through a fetch summary of excerpts).
- P case study page: https://p-org.github.io/P/casestudies (read through a fetch summary; short page).
- FoundationDB simulation paper: https://www.foundationdb.org/files/fdb-paper.pdf (fetch returned binary PDF; not read).
- TigerBeetle blog, protocol-aware DST: https://tigerbeetle.com/blog/2026-08-20-protocol-aware-dst (read through a fetch summary).
- SR 11-7 status: not retrievable in this pass (404). SR 26-2 is named only in search summaries and was not found in a primary source.

From memory (unverified in this pass):
- Feathers, *Working Effectively with Legacy Code* (2004): characterization tests and golden master.
- Claessen and Hughes, QuickCheck (ICFP 2000).
- NIST SP 800-53 controls CM-3, CM-4, CA-2.
- PIT (mutation testing for Java), Stryker (JavaScript and .NET); Approval Tests library.
- Rule of three, and the Clopper-Pearson exact interval (standard statistics).

Not found in search and not covered: Datadog formal methods, Modelator and Informal Systems tooling, Alloy and Lean case studies beyond the reference repository, Stryker and PIT primary sources.
