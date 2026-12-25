# CLI side: how the akka CLI participates with the marketplace

Source: akka/cli checkout at origin/main 401a48b (detached), scratchpad path `cli-main`. Marketplace cross-reference: `mkt-main` at v2.10.0 (4956b79).

All paths below are relative to the akka/cli repository root unless stated.

## 1. `akka specify init` and the refresh paths

### Channel resolution

- `--channel` takes `stable` (default when empty) or `edge`; any other value errors. `cmd/akka/sdd.go:1212-1224` (`applySddChannel`).
- `stable` sets the marketplace ref to the git tag `stable` (`sdd.go:1200`, `stableTag = "stable"`) and sets the constitution URL to `https://doc.akka.io/_attachments/constitution.md` (`sdd.go:33`).
- `edge` leaves both env vars unset. The marketplace then clones the default branch HEAD, and the constitution comes from `raw.githubusercontent.com/akka/akka-sdk/<ref>/...` with ref `main` (`sdd.go:39`, `defaultConstitutionRef`).
- `applySddChannel` writes into the environment with `os.Setenv`, and only when the variable is unset. Explicit flags and pre-set variables win over the channel default (`sdd.go:1226-1247`).

### Marketplace source

- Default repo: `https://github.com/akka/ai-marketplace.git` (`internal/sdd/marketplace.go:22`).
- `AKKA_MARKETPLACE_REPO` and `AKKA_MARKETPLACE_REF` override it (`marketplace.go:28-30`, read at `marketplace.go:48-55`).
- The plugin directory inside the repo is `plugins/akka` (`marketplace.go:35`).
- The CLI does not take a tarball and does not use the GitHub API. It runs `git clone` through `os/exec`:
  - Empty ref: `git clone --depth 1 <repo>` (HEAD).
  - Branch or tag: `git clone --depth 1 --branch <ref> <repo>`.
  - Commit SHA (7 to 40 hex characters): full clone, then `git checkout --detach` (`marketplace.go:211-235`).
- The clone goes to a temp directory, which is removed on return (`marketplace.go:96-101`). Nothing is cached between runs. Each install or refresh clones again.
- The version label comes from `git ls-remote --tags`, the first `v*` tag at HEAD (`marketplace.go:177`, field at `marketplace.go:124`).

### What is downloaded

- `commands/*.md` and `templates/*.md` are read from the clone (`marketplace.go:130-160`).
- The CLI keeps a fixed list of command names, `AllCommandNames`, with 13 entries: discover, specify, plan, tasks, implement, clarify, analyze, checklist, issues, build, deploy, review, visualize (`internal/sdd/agents.go:197-211`). The marketplace v2.10.0 `commands/` directory has 26 files, including `docs`, `harnesses`, `ship`, `status`, `inspect`, `setup`, `conform`, `converge` and `mode`. The CLI does not install those.
- Templates: `AllTemplateNames` is 6 core plus 12 optional names (`internal/sdd/templates.go:18-47`). `LoadTemplate` reads `.akka/templates/<name>.md` on disk first, then downloads the marketplace bundle (`templates.go:56-79`).
- The marketplace stores templates with a `-template` suffix. The CLI strips it (`marketplace.go:237-241`).

### What is written into a project

Common to all agents (`cmd/akka/sdd.go:1308-1380`, `installSddSurfaces`):

| Step | Written to | Source |
|---|---|---|
| Records the agent | `.akka/init-agent` | `internal/sdd/metadata.go:31`, `SaveInitAgent` at `metadata.go:42` |
| Akka AI context | `akka-context/` (default subdir) | zip from `https://doc.akka.io/java/_attachments/akka-docs-md.zip` (`internal/config/system.go:17-18`), `cmd/akka/code.go:423` |
| Constitution | `.akka/constitution/` | `https://doc.akka.io/_attachments/constitution.md` on stable, raw GitHub on edge (`cmd/akka/sdd.go:1484`) |
| Additional constitution, governance | `.akka/constitution/`, `.akka/governance/` | configured URLs only |
| Templates | `.akka/templates/*.md` | marketplace bundle (`marketplace.go:351-416`) |
| Download metadata | `.akka/download-metadata.json` | `metadata.go:26` |
| MCP config | profile path (table below) | `internal/sdd/resources.go:62` |
| Copilot instructions | `.github/copilot-instructions.md` | `resources.go:311`, only for profiles with `WritesCopilotInstructions` |

The `--agent` values and their per-harness files. Profile rows are in `internal/sdd/profiles.go` and `internal/sdd/agents.go`.

| `--agent` value (aliases) | Commands written | MCP config | AGENTS.md or CLAUDE.md |
|---|---|---|---|
| `neutral` (default when no flag) | none | `.mcp.json` | AGENTS.md from doc.akka.io (`AgentsMDURL`, `agents_neutral.go:16`) |
| `claude-code` (`claude`, `claudecode`) | `.claude/commands/akka.<name>.md` | `.mcp.json` | CLAUDE.md and AGENTS.md from doc.akka.io (`cmd/akka/code.go:631`) |
| `cursor` | `.cursor/rules/akka-<name>.md` | `.mcp.json` | docs-site assistant download (`sdd.go:1338`); exact files not traced |
| `vscode-copilot` (`copilot`) | `.github/prompts/akka-<name>.prompt.md` | `.vscode/mcp.json` | `.github/copilot-instructions.md` |
| `vs-copilot` (`visual-studio-copilot`) | `.github/prompts/akka-<name>.prompt.md` | `.mcp.json` | `.github/copilot-instructions.md` |
| `agy` (`antigravity`) | `.agents/skills/akka-<name>/SKILL.md` (one directory per skill) | `.agents/mcp_config.json` | AGENTS.md |
| `generic` | none | `.mcp.json` | AGENTS.md |
| `roo` (`roo-code`) | `.roo/rules/akka-<name>.md` | `.roo/mcp.json` | AGENTS.md |
| `trae` | `.trae/rules/akka-<name>.md` | `.trae/mcp.json` | AGENTS.md |
| `factory` (`factory-droid`) | none | `.factory/mcp.json` | AGENTS.md |
| `devin` | none | `.devin/mcp_config.json` | AGENTS.md |
| `junie` | none | `.junie/mcp/mcp.json` | AGENTS.md |
| `codex` (`openai-codex`) | none | none. A hint prints `codex mcp add akka -- akka mcp serve`. Writes `~/.codex/config.toml` only if the user does it | AGENTS.md |
| `warp`, `jules`, `zed`, `copilot-agent` | none | none (off-workspace; hint printed) | AGENTS.md |
| `kilo`, `cline`, `replit`, `jetbrains-copilot`, `xcode-copilot`, `nvim-copilot` | falls back to neutral with a warning | falls back to neutral | falls back to neutral |

Sources: profile rows at `profiles.go:195-390` (paths quoted above), `PendingAgents` at `agents.go:131`, and `ParseAgent` at `agents.go:164-190`.

Notes on the table:

- **Gemini is not a profile.** `grep -i gemini` finds it only in the companion ACP launcher (`internal/companion/skills/acp.go:32`, `gemini --acp`). `akka specify init --agent gemini` falls back to neutral with a warning (`agents.go:185-189`).
- **Antigravity is `agy`.** It writes into `.agents/skills/`, which is also the cross-tool Agent Skills location (`profiles.go:263-266`).
- **Claude Code plugin.** The CLI writes `.claude/commands/akka.*.md` directly. `--skip-commands` skips that step when a plugin supplies commands (`sdd.go:1062`). A Claude Code plugin install and an `init` without `--skip-commands` therefore write the same commands twice under different names (`akka.<name>.md` from the CLI, `/akka:<name>` from the plugin).
- **Commands are rewritten per harness.** `installBundleCommands` replaces `/akka:` with the harness prefix (`/akka.`, `/akka-`), adds a Copilot frontmatter block for `.prompt.md`, and prefers a customized file at `.akka/commands/<name>.md` if one exists on disk (`marketplace.go:418-461`).

### Writes outside the project

- None of the `--agent` values write into `~/.claude`, `~/.cursor` or similar. Codex is the exception that the CLI names but does not write (`profiles.go:385`).
- The system config is read (not written) from `C:\ProgramData\akka\config.yml` on Windows, `/Library/Application Support/akka/config.yml` on macOS and `/etc/akka/config.yml` otherwise (`internal/config/system.go:129-138`). On macOS, an MDM plist at `/Library/Managed Preferences/` takes precedence (`system.go:86-95`). That file can set `context-url`, `additional-constitution-url`, `governance-policy-url` and similar keys (`system.go:24-35`).
- The CLI's own cache is the temp directory used by the marketplace clone, which is deleted. There is no persistent cache.

### Refresh paths

- `akka_refresh` MCP tool: `internal/mcp/tools/sdd.go:359`, handler at `sdd.go:380`.
  - Reads the agent from `.akka/init-agent` first, then auto-detects (`sdd.go:404-409`).
  - Returns `already_up_to_date` when all tracked resources are fresh, unless `force=true` (`sdd.go:419-430`).
  - Calls `sdd.InstallResources` for the marketplace, unless the marketplace is fresh (`sdd.go:440`).
  - Shells out to its own binary: `akka code context-update <dir> --force [--assistant ...]` (`sdd.go:458`). This refreshes `akka-context/` and the AGENTS.md or CLAUDE.md files.
- `akka specify init` on an existing project re-runs the whole install. The marketplace templates are not overwritten (`marketplace.go:363-366`, "don't overwrite"). Commands are overwritten. Templates and commands are read from `.akka/` first, so local edits survive.
- `akka specify update` does not exist. A grep for `Use: "update"` under `cmd/akka/` finds only organization, secret and similar commands.
- `akka code context-update` exists (`cmd/akka/code.go:102`) and refreshes only the context and assistant files.

### Other `akka specify` subcommands

`cmd/akka/sdd.go:60-82` lists: init, status, conform, signoff, strike, waive, ship, mode, docs, harness attest, probes, governance, auditor-test, extension, conditions, fixtures, idea, ideas, run, experience. The `idea` command group is in `cmd/akka/sdd_idea.go:31-34`. The `idea gate|mock|send-back` names from the plugin text are not verified here, because the plugin mentions them and the MCP side has `akka_idea_gate_declare` and `akka_idea_mock_propose` (`internal/mcp/tools/`).

## 2. `akka mcp serve`

- Command: `cmd/akka/mcp_support.go:27-49`. Transport is stdio by default. The help text and examples are at `mcp_support.go:29-44`. An HTTP transport is not wired (`NewStreamableHTTPServer` and `ServeSSE` have no callers outside tests).
- Library: `github.com/mark3labs/mcp-go v0.55.1` (`go.mod:34`). Go directive `go 1.26.0`, toolchain `go1.26.5` (`go.mod:3,5`).
- Server construction: `internal/mcp/server.go:118-124`. Name `akka`, version `config.CommandVersion`, instructions `akkaInstructions` (`server.go:15`), tool capability on, **resource capability on with subscribe and listChanged both false**. **No prompts capability is declared.** `prompts/list` and `resources/templates/list` are not registered.
- Resources: two, both static, `akka://context` and `akka://regions` (`server.go:133-170`).
- Tool families. Each tool is registered in `internal/mcp/tools/*.go` and grouped into toolsets in `internal/mcp/toolsets/mapping.go`:

| Family | Example tools | Source |
|---|---|---|
| SDD and specify | `akka_sdd_init`, `akka_sdd_constitution`, `akka_sdd_get_template`, `akka_sdd_list_templates`, `akka_sdd_list_specs`, `akka_sdd_create_spec`, `akka_sdd_experience`, `akka_refresh` | `tools/sdd.go`, `tools/sdd_experience.go` |
| Run and idea | `akka_run_start`, `akka_run_context`, `akka_run_task`, `akka_run_thread`, `akka_run_decide`, `akka_run_close`, `akka_idea_gate_declare`, `akka_idea_mock_propose` | `tools/sdd_run*.go`, `sdd_gate.go`, `sdd_mock.go`, `sdd_task.go`, `sdd_thread.go`, `sdd_decide.go` |
| Exit conditions | `akka_ec_list`, `akka_ec_status`, `akka_ec_capture`, `akka_ec_conform`, `akka_ec_approve`, `akka_ec_waive_surface`, `akka_ec_summary`, `akka_ec_rollup`, `akka_ec_adequacy_submit`, `akka_harness_attest` | `tools/exitconditions.go` |
| Local runtime | `akka_local_start`, `akka_local_stop`, `akka_local_status`, `akka_local_run_service`, `akka_local_stop_service`, `akka_local_request`, `akka_local_logs`, cluster node tools | `tools/local.go`, `process_*.go` |
| Build and deploy | `akka_maven_compile`, `akka_maven_verify`, `akka_build_image`, `akka_push_image`, `akka_services_deploy`, `akka_services_list`, `akka_services_logs` | `tools/build.go`, `services.go` |
| Projects and routes | `akka_projects_*`, `akka_project_apply|export|validate`, `akka_routes_*`, `akka_hostnames_*`, `akka_organizations_list` | `tools/projects.go`, `routes.go`, `hostnames.go` |
| Backoffice | `akka_backoffice_*` (14 tools) | `tools/backoffice.go` |
| Browser | `akka_browser_*` (7 tools) | `tools/browser.go` |
| Git | `akka_git_*` (8 tools) | `tools/git.go` |
| Canvas | `akka_canvas_*` (6 tools) | `tools/canvas.go` |

`internal/mcp/toolsets/mapping.go` maps each tool name to its toolset. The tool families below come from the `mcp.NewTool` registrations in `internal/mcp/tools/`.

### How `akka_sdd_get_template` and `akka_sdd_constitution` get content

- `akka_sdd_get_template` calls `sdd.LoadTemplate` (`internal/mcp/tools/sdd.go:332-346`). It reads `.akka/templates/<name>.md` from the project directory first. If that is missing, it runs `git clone` of the marketplace and reads the template from the bundle. The download is not cached (`internal/sdd/templates.go:56-79`).
- `akka_sdd_constitution` calls `sdd.ComposedConstitution` (`tools/sdd.go:317-330`). That reads `.akka/constitution/akka-sdk-constitution.md` and, if present, `additional-constitution.md` from the project (`internal/sdd/constitution.go:107-129`). It does not download. The constitution comes from `doc.akka.io` at `akka specify init` time.
- The MCP server itself embeds nothing for these tools.

### Where the constitution comes from

- Stable channel: `https://doc.akka.io/_attachments/constitution.md` (`cmd/akka/sdd.go:33`).
- Edge channel: `https://raw.githubusercontent.com/akka/akka-sdk/main/docs/src/modules/ROOT/attachments/constitution.md` (`sdd.go:39-40`).
- Overrides: `AKKA_CONSTITUTION_URL` (full URL) or `AKKA_CONSTITUTION_REF` (akka-sdk ref) (`sdd.go:37-38`, `sdd.go:49-58`).
- The stale message at `cmd/akka/sdd.go:1346` says "will use embedded fallback". No embedded constitution exists (see section 3).

## 3. `go:embed` directives today

Output of `grep -rn "go:embed" --include=*.go` excluding tests:

| File:line | Pattern | Embeds | Size on disk |
|---|---|---|---|
| `cmd/akka/container_registry.go:540` | `resources/docker-credential-helpers/nix.sh` | Docker credential helper, POSIX | part of the 2.0K directory |
| `cmd/akka/container_registry.go:543` | `resources/docker-credential-helpers/windows` | Docker credential helper, Windows | part of the 2.0K directory |
| `cmd/akka/localutil/local_console_assets.go:20` | `assets/latest-console.zip` | Local console web app zip | **not in the checkout**; fetched at build (see below) |
| `cmd/akka/localutil/local_console_assets.go:23` | `assets/version.json` | Console version metadata | **not in the checkout**; fetched at build |
| `cmd/akka/localutil/reliability_assets.go:5` | `assets/reliability.html` | Reliability dashboard HTML | **not in the checkout**; copied from `reliability-ui/` at build (`Makefile:184`) |
| `internal/companion/experiments/catalogue/catalogue.go:17` | `*.yaml` | Three experiment catalogue files | 20K directory (`route-on-header.yaml` 720 B, `smaller-model.yaml` 725 B, `swap-model.yaml` 642 B) |
| `internal/companion/playgroundagents/template.go:22` | `all:template` | 8 files for a playground agent template | 50K directory |
| `internal/instancetypes/catalog.go:27` | `instance_types.json` | Instance type catalogue | 5,837 bytes |

Observations on the list:

- No embedded plugin content exists. `internal/sdd/embed.go:3-6` says so explicitly: "Embedded resources have been removed from the CLI binary."
- The local console zip is not in git. `Makefile:160-176` (`download-local-console-assets`) fetches it from a bucket with a SHA-256 check. `build-binaries` depends on that target (`Makefile:214`).
- `scripts/build-binaries.sh` builds with `CGO_ENABLED=0 -ldflags "-w -X .../config.CommandVersion=$VERSION"` (`scripts/build-binaries.sh:95`).

Binary size. The only built binary available is `C:/Users/tyler/integration-2026-12-04/akka-cli/build/akka.exe`, dated 2026-12-04 05:44. It is 144,263,168 bytes (137.6 MiB). It predates the current main and is not a measure of the current build. The release size is not measured here.

## 4. Version awareness

- `config.CommandVersion` is set by ldflags at build time, defaulting to `"unset"` (`internal/config/data.go:17-19`).
- **Commit #359** (`401a48b`, "new writes carry the CLI version") adds `writtenBy` to `idea.json` and to run headers:
  - Field at `internal/record/idea.go:150`, stamped at `idea.go:497`.
  - Field at `internal/record/receipt.go:475`, stamped at `receipt.go:893`.
  - The commit message says the field is additive and that "Nothing reads writtenBy yet."
- The local console has a compatibility check. `cmd/akka/localutil/local_console_assets.go` declares `MinCLIVersion` (`minCliVersion`, line 28), and `local.go:155-187` and `localutil/console_server.go:347` compare it against `config.CommandVersion` and print `NeedsNewerCLI`. This is the only minimum-CLI check found, and it concerns the local console, not the plugin.
- **No plugin version is recorded by `init`.** `.akka/download-metadata.json` records, per resource, the source URL, the marketplace commit SHA and the marketplace `Version` tag (`marketplace.go:124-141`, `SaveMarketplaceMeta` at `marketplace.go:244`). The tag is `v*` from `git ls-remote`. The marketplace `Version` field is therefore recorded in project metadata. Nothing reads it back to check compatibility.
- **No minimum-plugin or minimum-CLI notion exists in the plugin path.** A grep for `minCli`, `MinCLI`, `minPlugin` and `requiredCLI` across `internal/sdd` and `cmd/akka` finds only the local console entry above.
- `.akka/init-agent` (`metadata.go:31`) records the agent profile, not a version.

## 5. Release pipeline

- Build: `Makefile:214` `build-binaries` (depends on proto generation, local console assets and reliability dashboard), then `scripts/build-binaries.sh`.
- Version: `ci/version.sh` (called from `scripts/build-binaries.sh:9`). Tag format `cli-<semver>`, for example `cli-3.0.86`.
- Per-platform archives: `tar.gz` for Linux and macOS, `zip` for Windows, each containing the binary and the license files (`scripts/build-binaries.sh:95-101`).
- `.github/workflows/release.yml`:
  - Trigger: tag push (`release.yml:5`).
  - Runs `make test`, then `make build-binaries` (`release.yml:41-49`).
  - Uploads to Google Cloud Storage: production bucket `gs://$BUCKET/$VERSION/` and `gs://$BUCKET/latest/`, plus a dev bucket (`release.yml:65-135`). The public host is `downloads.akka.io` (`publish-cloudsmith.yml:32`, `publish-winget.yml:22`).
  - Creates the GitHub release with `gh release create --generate-notes` (`release.yml:142`).
- Downstream channels:
  - Cloudsmith (`.github/workflows/publish-cloudsmith.yml`).
  - winget (`.github/workflows/publish-winget.yml`).
  - Homebrew: `ci/post-release.sh:36` dispatches `update-akka.yml` in `akka/homebrew-brew`. The release issue template lists the steps (`ci/release-issue-template.md:28-45`).
  - Scoop: not found in the repository.
  - Install script: none found in the repository.
  - nfpm config for Linux packages: `nfpm.yaml`. No goreleaser config exists in the repository.
- Snapshot builds: `.github/workflows/snapshot.yml` publishes "snapshot-dev-..." pre-releases, which appear in the GitHub release list. Snapshot releases are not sent to downloads.akka.io, Cloudsmith, winget or Homebrew (`snapshot.yml:5`).

Release history from `gh release list -R akka/cli -L 30` (latest first, final releases only):

| Tag | Date |
|---|---|
| cli-3.0.86 (Latest) | 2026-11-27 |
| cli-3.0.85 | 2026-11-27 |
| cli-3.0.84 | 2026-11-19 |
| cli-3.0.83 | 2026-11-19 |
| cli-3.0.82 | 2026-11-12 |
| cli-3.0.81 | 2026-11-02 |
| cli-3.0.80 | 2026-11-02 |
| cli-3.0.79 | 2026-10-19 |
| cli-3.0.78 | 2026-10-16 |
| cli-3.0.77 | 2026-10-06 |
| cli-3.0.76 | 2026-09-23 |
| cli-3.0.75 | 2026-09-16 |
| cli-3.0.74 | 2026-09-11 |
| cli-3.0.73 | 2026-08-29 |
| cli-3.0.71 | 2026-08-18 |
| cli-3.0.70 | 2026-08-06 |
| cli-3.0.69 | 2026-08-06 |
| cli-3.0.68 | 2026-07-29 |
| cli-3.0.67 | 2026-07-22 |
| cli-3.0.66 | 2026-07-17 |
| cli-3.0.65 | 2026-06-22 |
| cli-3.0.64 | 2026-06-18 |
| cli-3.0.63 | 2026-05-28 |
| cli-3.0.62 | 2026-05-18 |
| cli-3.0.61 | 2026-05-12 |
| cli-3.0.60 | 2026-04-30 |
| cli-3.0.59 | 2026-04-15 |
| cli-3.0.58 | 2026-04-10 |

Cadence: 28 final releases in the list between 2026-04-10 and 2026-11-27 (about 33 weeks), roughly one every 8 days. `cli-3.0.72` does not appear in the list. The list also holds snapshot pre-releases, which are excluded above. Current main (`401a48b`) is `cli-3.0.86-39-g401a48b` by `git describe`, so 39 commits sit past the released tag.

## 6. Extension points

Each entry names the files that would change and what already exists.

**(a) Embedded and written per harness by `init`.**
- Existing: the install loop already writes per-harness command files from a bundle (`internal/sdd/marketplace.go:351-461`), keyed by `AgentProfile` (`profiles.go`). The loop has a `SkipCommands` option that the plugin path already uses (`sdd.go:1062`).
- Changes would go in `internal/sdd/marketplace.go` (replace the clone with `//go:embed` of a `plugins/akka` copy under `internal/sdd/`), `internal/sdd/resources.go:37` (`InstallResources`), and `cmd/akka/sdd.go:1308` (`installSddSurfaces`). `internal/sdd/embed.go` already holds the package's embed placeholder.
- The released binary would carry the content from the build, so it matches the CLI version. The cost is the size of the plugin text in the binary, and a new build for each plugin change.
- Gap: the 13-command list (`agents.go:197`) and the 18 default template names (`templates.go:18-47`) are hard-coded. Plugin commands outside that list (docs, ship, harnesses and others) would need the list widened.

**(b) Served as MCP prompts so each harness gets commands from the running binary.**
- Existing: none. `server.go:122-123` declares tools and resources only. The library (`mark3labs/mcp-go v0.55.1`) supports prompts, so the capability would be added at `internal/mcp/server.go:118-124` and handlers registered alongside `registerResources` (`server.go:133`).
- Files: `internal/mcp/server.go` (capability and registration), a new file in `internal/mcp/` for the prompt handlers, and the command text (embedded or read from `internal/sdd`).
- Effect: harnesses that consume MCP prompts would list the commands from `akka mcp serve`. Which harnesses consume MCP prompts is not checked here.

**(c) Served as MCP resources or a tool returning station instructions.**
- Existing: two resources (`akka://context`, `akka://regions`, `server.go:134-170`). `akka_sdd_get_template` and `akka_sdd_constitution` already return text by name (`internal/mcp/tools/sdd.go:317-346`). `akka_sdd_experience` and the run tools (`akka_run_*`) already carry per-station state (`internal/mcp/tools/sdd_experience.go`, `sdd_run*.go`).
- Files: `internal/mcp/server.go` (new resource or tool registration) and `internal/mcp/tools/sdd.go` (tool handler). The resource-capability flags at `server.go:123` would change if the resources list changed (`listChanged`).
- Effect: content comes from the binary's version, and agents fetch it when they need it.

**(d) Printed by a command such as `akka specify instructions <station>`.**
- Existing: `akka specify docs` prints where rendered docs are (`cmd/akka/sdd.go:83-131`). `akka specify status|conform|ship` already print per-station text from the record (`sdd.go:309-375`, `651-808`). There is no `instructions` command (no `Use: "instructions"` under `cmd/akka/`).
- Files: a new `cmd/akka/sdd_instructions.go` (cobra command, added at `cmd/akka/sdd.go:62-80`), and the text source (embedded under `internal/sdd` or read from `.akka/templates/`).
- Effect: a shell command, not an MCP call. Any agent with a shell can run it. It depends on the installed binary version, the same as (b) and (c).

## Observations

- The CLI installs the marketplace at runtime by cloning git. The channel is an environment variable or a flag, and the released CLI's default is the `stable` tag. Plugin text and CLI commands therefore come from two independently versioned sources, and nothing checks compatibility between them.
- The CLI installs 13 of the 26 command files that marketplace v2.10.0 ships (`agents.go:197`, `marketplace.go:418`). Any plugin command outside the list is not written by `init`, even when the CLI is current.
- `--skip-commands` exists because the plugin supplies commands (`sdd.go:1062`). The CLI and the plugin both write `/akka` command content into `.claude/commands/` for Claude Code when the flag is absent.
- The MCP server declares no prompts capability (`server.go:122-123`). Its two resources are static and do not carry plugin text.
- `writtenBy` (commit #359) is recorded and not read. No code compares a project's recorded marketplace tag with the running CLI.
- `.akka/download-metadata.json` records the marketplace tag, but nothing reads it back for compatibility (`marketplace.go:124-141`).
- The constitution download message refers to an "embedded fallback" (`cmd/akka/sdd.go:1346`). The embed was removed (`internal/sdd/embed.go:3-6`). The message is stale.
- The local console zip and reliability HTML are fetched at build time, not committed. A source build without `make download-local-console-assets` fails to compile the `localutil` package.
- Gemini has no profile. Antigravity is the `agy` profile and writes into `.agents/skills/`.
- The `akka specify idea` command group (`cmd/akka/sdd_idea.go:31`) and MCP tools `akka_idea_gate_declare` and `akka_idea_mock_propose` are present on main at 401a48b. The released 3.0.86 binary is not checked here, so whether `gate|mock|send-back` exist in it is taken from the study brief.
