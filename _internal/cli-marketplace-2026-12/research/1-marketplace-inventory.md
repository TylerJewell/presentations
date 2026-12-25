# Marketplace inventory: akka/ai-marketplace at 4956b79

Scope: the akka/ai-marketplace repository, checked out detached at `origin/main` commit `4956b79` (tag `v2.10.0`, and `stable` also points there on the remote, confirmed with `git ls-remote --tags` on 2026-12-07). Read-only. Nothing was edited, committed, pushed or opened.

Checkout: `C:/Users/tyler/AppData/Local/Temp/claude/s/699422545260/scratchpad/mkt-main`

Method notes:

- Counts of CLI and MCP references are regex line counts over the Markdown and TOML text (`\bakka (specify|mcp|...)\b` and `\bakka_[a-z_]+`). They are not a parse. The compatibility checker in the `tyler/cli-compat-check` branch does the authoritative walk, and it was read, not run.
- The working copy has CRLF line endings because `core.autocrlf` is `true` on this machine. The index stores LF (`git ls-files --eol` shows `i/lf`). To test the drift check, `bin/generate-harnesses.py` was run in a scratch copy and its output was compared with the committed tree after normalizing line endings. The two trees matched exactly, so the committed generated artifacts are in sync with their sources.
- Commit-history counts use `git log --since="120 days ago"` on `plugins/akka/commands` and `plugins/akka/templates`.

---

## 1. File classes

| Class | Path | Files | Bytes | Source or generated | Read by, and how |
|---|---|---|---|---|---|
| Command sources | `plugins/akka/commands/*.md` | 24 | 506,217 | Source | Claude Code plugin (marketplace `source: ./plugins/akka`, `.claude-plugin/marketplace.json:10`). The CLI's `akka specify init` clones the marketplace at a ref and reads these files (`internal/sdd/marketplace.go:129-145`, CLI checkout). The generator reads them as its only input (`bin/generate-harnesses.py:27`). |
| Generated Gemini commands | `commands/*.toml` | 24 | 500,904 | Generated, committed | Gemini extension (`gemini-extension.json`). Written by `gen_gemini` (`bin/generate-harnesses.py:106-132`). The CLI does not read them. |
| Visualize template copies, Gemini | `commands/visualize-templates/*.md` | 2 | not counted separately | Generated copies | Gemini visualize command resolves them beside the installed TOML (`bin/generate-harnesses.py:76-84`). |
| Generated Codex and AGY skills | `skills/*/SKILL.md` | 24 | 500,385 | Generated, committed | Codex through the root marketplace (`.agents/plugins/marketplace.json:8-17`, `source.path: "."`). Antigravity through root `plugin.json` plus `skills/` (`README.md:139`). Written by `gen_codex` (`bin/generate-harnesses.py:143-176`). |
| Visualize template copies, skills | `skills/visualize/templates/*.md` | 2 | included in 512,673 for all 26 files | Generated copies | Same as above, for skill-based harnesses (`bin/generate-harnesses.py:86-95`). |
| Generated root manifests | `plugin.json`, `mcp.json`, `mcp_config.json`, `gemini-extension.json`, `.codex-plugin/plugin.json`, `.agents/plugins/marketplace.json` | 6 | each under 1 KB | Generated, committed | Gemini, Codex, Antigravity, and the Agent Plugins 1.0 spec (no harness reads `mcp.json` today, `README.md:141`, `HARNESSES.md:49-50`). |
| Templates | `plugins/akka/templates/*` | 24 | 178,772 | Source | The CLI copies them into the project's `.akka/templates/`, stripping the `-template` suffix (`internal/sdd/marketplace.go:146-160`, `templateKey` at `:237-241`). The Claude plugin reads them through `${CLAUDE_PLUGIN_ROOT}/templates` (`plugins/akka/commands/visualize.md:62-64`). The visualize command falls back to a raw GitHub URL on the `stable` ref (`plugins/akka/commands/visualize.md:67`). |
| Harness asset | `plugins/akka/harnesses/content/diagram_check.py` | 1 | 14,706 | Source | `/akka:harnesses` copies it into the project's `/harnesses/content/` (`plugins/akka/commands/harnesses.md:60-62`). `/akka:docs` runs it (`plugins/akka/commands/docs.md:412`). No file in the CLI checkout refers to it. |
| Hand-written skills | `plugins/akka/skills/**/SKILL.md` and `references/*.md` | 18 | 28,074 | Source | Claude plugin (directory `plugins/akka`). Codex through `plugins/akka/.codex-plugin/plugin.json:8` (`"skills": "./skills/"`). Twelve are `akka-*` alias skills (about 230 bytes each), plus `akka-sdd` and `ask-console`. |
| Deprecated plugin commands | `plugins/akka-specify/commands/*.md` | 13 | 157,709 | Source | Claude Code only, through the `akka-specify` marketplace entry (`.claude-plugin/marketplace.json:14-19`). The CLI reads only `plugins/akka` (`marketplacePluginPath`, `internal/sdd/marketplace.go:35`). |
| Deprecated plugin templates | `plugins/akka-specify/templates/*.md` | 5 | 21,079 | Source | Same as above. |
| Hand-written manifests | `.claude-plugin/marketplace.json`, `plugins/akka/.claude-plugin/plugin.json`, `plugins/akka/.codex-plugin/plugin.json`, `plugins/akka/.mcp.json`, `plugins/akka-specify/.claude-plugin/plugin.json` | 5 | each under 1 KB | Source (the `version` fields are rewritten by a script) | Claude Code (marketplace and plugin), Codex (`plugins/akka/.codex-plugin`), Claude plugin MCP config. |
| Scripts | `bin/generate-harnesses.py` (10,300 B), `bin/set-plugin-versions.sh` (2,825 B) | 2 | 13,125 | Source | Run by hand, by `harnesses.yml`, and by `version-bump.yml`. No harness reads them. |
| Workflows | `.github/workflows/harnesses.yml` (1,524 B), `version-bump.yml` (2,602 B) | 2 | 4,126 | Source | GitHub Actions. |
| Documentation | `README.md` (198 lines), `HARNESSES.md` (87), `RELEASING.md` (47), `plugins/akka/README.md` (2,469 B), `plugins/akka-specify/README.md` (1,271 B), `ACKNOWLEDGEMENTS.md`, `LICENSE`, `NOTICE` | 8 | | Source | Read by people. The plugin README is also loaded by Claude Code as plugin text. |

The generated files reproduce the Markdown sources in TOML and SKILL.md wrappers. The byte totals therefore repeat the command text. They are not additional content.

---

## 2. Coupling to the CLI

### 2a. Counts per file class

Counts are regex line counts (see method notes).

| Class | Files | Lines naming an `akka <subcommand>` | Lines naming an `akka_*` MCP tool | Distinct `akka_*` names |
|---|---|---|---|---|
| `plugins/akka/commands` | 24 | 178 | 508 | 73 |
| `plugins/akka/skills` | 18 | 2 | 18 | 8 |
| `plugins/akka/templates` | 24 | 2 | 0 | 0 |
| `plugins/akka-specify/commands` | 13 | 69 | 182 | 39 |
| `plugins/akka-specify/templates` | 5 | 0 | 0 | 0 |
| Generated `commands/*.toml` | 24 | 178 | 508 | 73 |
| Generated `skills/*/SKILL.md` | 24 | 178 | 508 | 73 |

The generated files carry the same coupling as their sources, because they are copies.

### 2b. Ten most coupled files

Ranked by CLI-subcommand lines plus MCP-tool lines, in `plugins/akka/commands`:

| Rank | File | CLI lines | MCP lines | Total |
|---|---|---|---|---|
| 1 | `discover.md` | 29 | 47 | 76 |
| 2 | `deploy.md` | 11 | 52 | 63 |
| 3 | `specify.md` | 15 | 41 | 56 |
| 4 | `implement.md` | 16 | 36 | 52 |
| 5 | `review.md` | 11 | 39 | 50 |
| 6 | `conform.md` | 13 | 31 | 44 |
| 7 | `plan.md` | 12 | 29 | 41 |
| 8 | `converge.md` | 10 | 27 | 37 |
| 9 | `analyze.md` | 10 | 25 | 35 |
| 10 | `tasks.md` | 9 | 25 | 34 |

`inspect.md` has 27 MCP lines and no CLI-subcommand lines (total 27), so it falls below the cut.

### 2c. What the text names

**CLI subcommands.** The most frequent forms, counted across `plugins/akka/commands`, `skills` and `templates`:

- `akka specify run start` and `run close` (over 35 lines), with `--run`, `--station`, `--command`, `--outcome`.
- `akka specify idea …`: `idea next`, `idea list --json`, `idea new`, `idea show`, `idea link`, `idea mock propose|list|accept`, `idea gate declare|approve|list`, `idea send-back`. The three the brief names are `idea gate` (for example `implement.md:274`, `plan.md:241`), `idea mock` (`discover.md:117`) and `idea send-back` (`review.md:263`).
- `akka specify ideas adopt --idea`, `akka specify probes run|findings|list|target|approve|test`, `akka specify conform`, `akka specify ship`, `akka specify mode --allows` and `mode a-la-carte --exit-conditions`, `akka specify init`, `akka specify conditions author`.
- `akka version`, `akka config set`, `akka auth login`, `akka project settings down-region`, `akka mcp serve --disable-prompt` (`plugins/akka/.mcp.json:5`).

**MCP tools.** 81 distinct `akka_*` names appear across commands, skills and templates. The most frequent, by occurrence in `plugins/akka/commands`, are `akka_run_context` (137), `akka_run_start` (51), `akka_run_close` (48), `akka_run_decide` (41), `akka_sdd_list_specs` (39), `akka_sdd_constitution` (18), `akka_git_status` (16), `akka_sdd_get_template` (14), `akka_ec_summary` (13) and `akka_backoffice_list_components` (13).

**File paths the CLI writes or the plugin expects.** These are repository-relative and are the CLI's file format as well as the plugin's.

- `.akka/record/` (64 occurrences). The idea record, which the run commands write.
- `.akka/models.md`, `.akka/reliability.yml`, `.akka/reliability.manifest`, `.akka/review-checklist.md`, `.akka/app.yaml` (written by `/akka:docs`), `.akka/harnesses.lock`, `.akka/discovery/`, `.akka/templates/`.
- `discovery/<topic>/…` (`topic.md`, `scan.md`, `research.md`, `mocks/index.md`, `experience-study.md`, and others).
- `.mcp.json`, `akka-context/`, `specs/`.

**JSON fields in CLI answers.** The plugin reads these by name: `sentBackMocks` (`discover.md:35`), `agentDecisions` (`analyze.md:63`), `gatesUnread` (`implement.md:32`), `notPlaced` (`discover.md:763`, and `idea.notPlaced` in the same command), `recorded` and the `refused` kinds `paused`, `limit`, `shipped`, `dropped`, `approval`, `order`, `no-idea-enforced`, `idea-unresolved`, `console-run` (`analyze.md:112`), and `--json` output of `idea list`, `idea next` and `idea show`.

**Flags.** The most frequent long flags across the plugin text are `--idea` (66 occurrences), `--outcome` (39), `--json` (34), `--run` (28), `--station` (25), `--question` (15), `--from` (14), `--allows` (14), `--error` (13), `--porcelain` (12), `--as-engine` (9), `--exit-conditions` (8), `--database-var` (8), `--probe` (7).

### 2d. Harness-specific content with no CLI-version dependency

| Item | Where | What it is |
|---|---|---|
| `description:` frontmatter | All 24 command sources | Read by Claude Code and by the generator (`bin/generate-harnesses.py:47-49`). |
| `handoffs:` frontmatter | 21 of 24 command sources, for example `specify.md:3-17` | Claude-only. Names agents such as `akka.plan`. Dropped for other harnesses (`HARNESSES.md:65`). |
| `tools:` frontmatter | 1 command source | Claude-only. |
| `$ARGUMENTS` | 24 command sources | Claude's argument placeholder. The generator rewrites it to `{{args}}` for Gemini (`bin/generate-harnesses.py:119`). For Codex it drops the placeholder block and substitutes wording (`:135-140`). |
| Codex `interface` block | `plugins/akka/.codex-plugin/plugin.json:10-28` | Display name, `brandColor`, `defaultPrompt`, legal URLs. Codex-only. |
| Agent Plugins `$schema` URLs | `bin/generate-harnesses.py:204`, `:215` | Pinned to `1.0.0`. |
| `type: "stdio"` | `bin/generate-harnesses.py:216` | Only in the AP 1.0 `mcp.json`. |
| Slash prefixes | `README.md:92-94`, `README.md:41-43` | `/akka:` for Claude and Gemini, `/akka.` for CLI-installed commands, `$akka:` for Codex. |
| Template path rewrite | `bin/generate-harnesses.py:69-103` | Rewrites `${CLAUDE_PLUGIN_ROOT}/templates` to `templates/` for skills and to `visualize-templates/` for Gemini, and adds locate instructions. |
| Gemini extension location | `plugins/akka/commands/visualize.md` (generated text) | Gemini finds its install with `gemini extensions list`. |

---

## 3. Change coupling (last 120 days)

Commits touching `plugins/akka/commands` or `plugins/akka/templates` since 2026-08-09: **43**. Of those, 41 touched commands and 26 touched templates.

The message or body of **12 of the 43** names a CLI feature, a CLI version or a CLI PR, using these patterns: `akka/cli #`, `Needs akka/cli`, `akka specify`, `akka_*`, `older CLI`, `released CLI`, `--help`, or a `tyler/` branch name.

Two squash-merged commits carry most of the detail. `f81da95` (#52, 2026-12-03) has 29 sub-messages and 75 matching CLI lines. `cda78ae` (#51, 2026-11-26) has 54 sub-messages and 40 matching lines.

Explicit CLI PR and branch references found in those messages:

- `f81da95`: `akka/cli #315`, `#325` (five times), `#337`, `#339`, and the unopened branches `tyler/idea-decisions`, `tyler/idea-mocks`, `tyler/station-run-outcomes`, `tyler/experience-in-stations`, `tyler/conform-idea-specs` ("PR not yet opened").
- `cda78ae`: `akka/cli #296` and `tyler/ideas-task-integration`.

Ten representative changes that had to land with or after a CLI change:

| Date | Commit | Change in the plugin | CLI dependency stated in the commit |
|---|---|---|---|
| 2026-08-10 | `34596ca` (v2.8.0) | Adds `/akka:mode`, which shells out to `akka specify mode`. | "requires Akka CLI 3.0.70 or later". There is no MCP tool for mode. |
| 2026-08-18 | `3a093f8` (#26) | Gates exit-condition capture on the mode. | Depends on the CLI's mode behaviour. |
| 2026-11-09 | `eab5bf5` | Specify and conform stop on an older CLI when the project has discovery. | Detected with `akka specify probes --help` listing `findings`. |
| 2026-11-09 | `3eca611` | Commands name the CLI they need. | Calls `akka specify probes`, `akka specify conform` and `akka bom generate`. |
| 2026-11-16 | `8ea3ccf` | Every command runs `akka specify mode --allows <name>` before it runs. | Commands stop on the CLI's message. Older CLIs are detected by the failure. |
| 2026-11-16 | `3d371ab` | Provenance check and enforced-mode dead ends. | "A CLI older than 3.0.74 that rejects --allows" is handled in text. |
| 2026-11-16 | `3fb046c` | Specify names the seven discovery gates. | Depends on a CLI that scopes the gates in. |
| 2026-11-20 | `901f1fa` (#50) | Discover runs `akka specify probes run`, so the conform gate `PROC-FINDINGS-PROBE-RAN` passes. | Depends on the CLI's probes commands and on their result files. |
| 2026-11-26 | `cda78ae` (#51) | Every station command opens and closes a run with `akka_run_start` and `akka_run_close`. | "A CLI without the run commands is reported and the command continues." Cites CLI #296. |
| 2026-12-03 | `f81da95` (#52) | Remade sent-back mocks use `akka_idea_mock_propose`, and `conform` and `ship` pass `--idea` only to a CLI whose help lists it. | "The released CLI 3.0.86 has no --idea on either command." The remake "lands as its own change once akka/cli #325" ships. |

Two more are worth naming. The `f81da95` sub-message "fix(akka): discover's experience wait quotes the question it names" says "Release order: the akka CLI with #339 first, then this plugin." The `f81da95` sub-message on implement gating says `akka specify idea mock list --json` is the source of truth because the CLI "never writes that line".

---

## 4. Installation and update, per harness

| Harness | What the user runs | Ref fetched | What is read | How updates arrive | Pinning |
|---|---|---|---|---|---|
| Claude Code | `/plugin marketplace add akka/ai-marketplace@stable`, then `/plugin install akka@ai-marketplace`, `/reload-plugins`, `/akka:setup` (`README.md:9-14`) | `stable` tag | `.claude-plugin/marketplace.json` → `./plugins/akka`: commands, skills, templates, harnesses, `.mcp.json` | Moving the `stable` tag changes what a re-add fetches. The repo documents no update command. | `@vX.Y.Z` is named as allowed (`README.md:170-171`). |
| Codex | `codex plugin marketplace add akka/ai-marketplace@stable`, then `codex plugin add akka@akka-ai-marketplace` (`README.md:28-30`) | `stable` tag. The marketplace name must be `akka-ai-marketplace` in that tag (`README.md:34`). | Root `.agents/plugins/marketplace.json` → root `.codex-plugin/plugin.json` and generated `skills/`. Inline MCP `akka mcp serve` (`.codex-plugin/plugin.json:9-16`). | As for Claude Code. | As for Claude Code. |
| Codex, second path | `plugins/akka` as a plugin directory (`README.md:36-39`) | Whatever is checked out | `plugins/akka/.codex-plugin/plugin.json`, which points MCP at `./.mcp.json` (line 9) and skills at `./skills/` (hand-written aliases). | Not documented. | Not documented. |
| Antigravity (`agy`) | `agy plugin install https://github.com/akka/ai-marketplace` (`README.md:18-19`) | Default branch, that is `main`. The README says so explicitly (`README.md:22-24`). | Root `plugin.json` and `mcp_config.json`, plus generated `skills/`. | Each install reads `main`. | Not supported by `agy` (`README.md:22-24`, `README.md:182-185`). |
| Gemini CLI | No install command in the repo. | Not documented. | Root `gemini-extension.json` and `commands/*.toml`. | Not documented. | Not documented. |
| Cursor, VS Code Copilot, Claude Code via CLI | `akka specify init . --agent cursor` (or `vscode-copilot`, `claude-code`) (`README.md:55-58`) | CLI channel. `--channel` defaults to `stable`, which sets `AKKA_MARKETPLACE_REF=stable` (`cmd/akka/sdd.go:1216-1218`, CLI). `--channel edge` leaves the ref empty, so the default branch is used (`:1219-1221`). `AKKA_MARKETPLACE_REPO` and `AKKA_MARKETPLACE_REF` override both (`internal/sdd/marketplace.go:29-30`, CLI). | The CLI clones the repo at that ref and reads `plugins/akka/commands` and `plugins/akka/templates` (`internal/sdd/marketplace.go:129-160`, CLI). It then writes harness files, such as `.claude/commands/`, `.cursor/rules/` and `.github/prompts/` (`README.md:63-67`). | Running `akka specify init` again re-fetches. `CheckMarketplaceFreshness` compares the recorded commit with `git ls-remote` on the ref (`internal/sdd/marketplace.go:265-307`, CLI). | A recorded commit SHA is never reported as drifting (`:274-276`). |

Where the CLI participates in the plugin paths:

- `/akka:setup` runs `akka specify init . --agent claude-code --skip-commands`, which clones the project scaffold, writes `.mcp.json`, and downloads templates (`plugins/akka/commands/setup.md:205-208`). It asks the user to upgrade if `--skip-commands` is unknown (`:211-212`).
- `/akka:mode` runs `akka specify mode` (`plugins/akka/commands/mode.md:96-99`).
- `/akka:docs` and `/akka:harnesses` depend on CLI `/harnesses` surfaces only through text. No code path in the marketplace checks them.
- The Claude plugin's `.mcp.json` runs `akka mcp serve --disable-prompt` (`plugins/akka/.mcp.json:4-6`). The generated root manifests run `akka mcp serve` with no flag (`bin/generate-harnesses.py:33`).

---

## 5. Release mechanics

Steps, as written in `RELEASING.md:3-21` and `.github/workflows/version-bump.yml:57-118`:

1. Choose a version.
2. Dispatch `version-bump.yml` with that version. It runs `bin/set-plugin-versions.sh`, which rewrites `version` in `plugins/akka/.claude-plugin/plugin.json`, `plugins/akka/.codex-plugin/plugin.json` and the `akka` entry of `.claude-plugin/marketplace.json` (`bin/set-plugin-versions.sh:67-69`). It then runs the generator, which rewrites the root manifests (`:71`). The workflow opens a PR on `main` (`version-bump.yml:83-93`).
3. Merge that PR.
4. Create a GitHub release at `main`, then move the tag: `git tag -f stable <version>` and `git push -f origin refs/tags/stable` (`version-bump.yml:107-115`, `RELEASING.md:8-9`).

The `v2.10.0` bump is commit `4956b79` (PR #56). It changes six version fields and nothing else. Commit `f81da95` (#52) is the last feature commit in that release.

What the channel names mean:

- `stable` is a floating tag. It "always points at the tip of `main` at the moment of a release cut" (`RELEASING.md:25`). The tag is force-moved by design (`RELEASING.md:26-28`). Rollback re-points it at an earlier release commit (`RELEASING.md:29-31`).
- `edge` is not a tag. It is `main`'s HEAD (`RELEASING.md:33-39`). The CLI maps `--channel edge` to an unset ref, so the default branch is cloned (`cmd/akka/sdd.go:1219-1221`).
- The CLI's constitution has its own channel URL on the docs site, `https://doc.akka.io/_attachments/constitution.md` (`cmd/akka/sdd.go:33`). That is separate from the marketplace tag (`RELEASING.md:17-21`).

Consumers of the channel name:

| Consumer | Where | Use of `stable` |
|---|---|---|
| Claude Code install | `README.md:10` | `@stable` on the marketplace add |
| Codex install | `README.md:29` | `@stable` on the marketplace add |
| Install table | `HARNESSES.md:13`, `:15` | Same, in the table |
| CLI | `cmd/akka/sdd.go:1200` (`stableTag`), `:1216-1218` | Default `--channel`; sets the ref |
| CLI | `internal/sdd/marketplace.go:29-30` | `AKKA_MARKETPLACE_REF` |
| Plugin text | `plugins/akka/commands/visualize.md:67` | Raw GitHub URL at `stable` for template fallback |
| CLI documentation (other repo) | `docs/specify-staging-channels.md:16-17` | Describes the channel mapping |

---

## 6. Version ties between plugin and CLI

**Plugin version.** The `akka` plugin is `2.10.0` in six descriptors: `.claude-plugin/marketplace.json:12` (the `akka` entry), `plugins/akka/.claude-plugin/plugin.json:4`, `plugins/akka/.codex-plugin/plugin.json:3`, `plugin.json:4`, `gemini-extension.json:3` and `.codex-plugin/plugin.json:3`. `akka-specify` is `2.1.0` and is excluded from the bump (`.claude-plugin/marketplace.json:15-18`, `bin/set-plugin-versions.sh:3`). `bin/generate-harnesses.py:28-29` reads the version from `plugins/akka/.claude-plugin/plugin.json`.

**Minimum-CLI declarations on main.** None. No manifest declares a CLI version. No file named `cli-version` exists on `main`.

**CLI-version checks in text on main.** The plugin text decides compatibility by version threshold or by feature detection:

| Check | Where | What it does |
|---|---|---|
| `akka specify mode` requires 3.0.70 | `plugins/akka/commands/mode.md:96-99`; `skills/mode/SKILL.md:84` | Reports a too-old CLI, shows `akka version`, gives an upgrade command. |
| "older than 3.0.74" | `plugins/akka/commands/build.md:51`, `clarify.md:111`, `conform.md:107`, `implement.md:117`, `plan.md:113`, `setup.md:29`, `tasks.md:107` | Mode check that predates 3.0.74 is skipped with a note. |
| `--skip-commands` | `plugins/akka/commands/setup.md:211-212` | Stops with an upgrade message if the flag is unknown. |
| `akka specify probes --help` lists `findings` | `plugins/akka/commands/discover.md:23`; `conform.md:22`; `specify.md:25` | Stops on a CLI without discovery support. |
| `--help` lists `--idea` | `plugins/akka/commands/conform.md:192`; `ship.md:134`, `:213` | Passes `--idea` only where the flag exists. |
| `akka_run_start` tool or `akka specify run start --help` | Station commands; commit `cda78ae` | Selects the idea-record flow. An older CLI exits 0 on an unknown subcommand, so the check reads `--station` from help. |

The branch `tyler/cli-compat-check` in `mkt-cli-compat` adds the explicit tie. It adds `plugins/akka/cli-version` set to `3.0.86` (commit `6625456`), `bin/check-cli-compat.py` (383 lines), and `.github/workflows/cli-compat.yml`. The workflow fails on pushes to and pull requests into `release/**`, and reports only on pull requests into `main` (`continue-on-error` when the base is `main`). Commit `97fa373` lets `version-bump.yml` take a `base` input, so releases come from `release/<x.y>`. The branch's `RELEASING.md` text says `stable` moves only to a commit that passes the check. None of this is on `main`.

The checker reads each `akka …` command in code spans and fenced blocks, walks the released CLI's `--help` tree, and reports unknown commands and flags. It does not check MCP tool names or JSON fields.

---

## Observations

- `main` carries a set of unmerged CLI dependencies. The `f81da95` and `cda78ae` messages name CLI PRs #296, #315, #325, #337 and #339, and five unopened `tyler/*` branches. The text on `main` handles a missing CLI by feature detection, but it does not declare which CLI release each command needs.
- The `stable` tag is cut from `main` (`RELEASING.md:25`). Nothing on `main` checks the plugin's CLI names before the tag moves. The `tyler/cli-compat-check` branch adds that check, and that branch is where the release-branch model is described.
- Generated artifacts match their sources after line-ending normalization (see method notes). A Linux CI run would not see drift.
- The Claude plugin and the Codex root path read different skill sets. The Claude plugin reads twelve alias skills plus `akka-sdd` and `ask-console` from `plugins/akka/skills`. The root Codex path reads 24 generated full skills from `skills/`.
- Two Codex manifests exist. `plugins/akka/.codex-plugin/plugin.json` points MCP at `./.mcp.json`. The root `.codex-plugin/plugin.json` inlines it. The root one is generated, and the plugin one is hand-maintained.
- The MCP invocation differs. `plugins/akka/.mcp.json` and `README.md:38` use `akka mcp serve --disable-prompt`. The generator's `MCP` constant (`bin/generate-harnesses.py:33`) and every generated root manifest omit the flag.
- No install command for Gemini appears in the README or in `HARNESSES.md`. Its ref behaviour is undocumented.
- The `visualize` command fetches templates from a raw GitHub URL on `stable` at run time (`plugins/akka/commands/visualize.md:67`), so the running plugin depends on the `stable` tag as well as on the installed copy.
- The `diagram_check.py` script is copied into projects by a command. Its path is a plugin-relative path written as plain text, with no harness-specific variable.
