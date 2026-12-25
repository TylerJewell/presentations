# Harnesses and precedent: plugin install, versions, MCP prompts, skills, updates

Research date: 2026-12-07. Scope: external facts only. Nothing was posted or installed.

Marks used in every table:

- **read**: the primary page was fetched and the fact was taken from it.
- **search-only**: the fact came from a search result snippet, not from a fetched primary page.
- **unverified**: no primary source was found, or the primary fetch failed.

Two notes on method. First, Cursor's own docs (`cursor.com/docs/plugins`) redirected to a non-Cursor domain (`docs.grok.com`). This research did not follow that redirect, so every Cursor fact below is search-only or unverified. Second, the four CLIs in the list that were not checked (Vercel, Cloudflare/wrangler, Heroku, GitHub CLI, Prisma, Expo, Convex) are not covered in the precedent section. Six CLIs were checked: Nx, Angular, Firebase, Supabase, Stripe, plus the Gemini/Antigravity cross-check.

---

## 1. Install from a local directory or file path (not a git URL)

| Harness | Local path install | Non-interactive? | Mark | Source |
|---|---|---|---|---|
| Claude Code | `claude plugin marketplace add ./my-marketplace` registers a local marketplace directory. Plugins with relative-path sources load in place from that directory. `claude plugin install <name>@<marketplace>` installs from it. Session-only loading uses `claude --plugin-dir <path>`. The settings key is `extraKnownMarketplaces`. | Yes. Each step is a shell command. Output lines are stable (`✔ Added marketplace`, `✔ Installed plugin`). | read | [S1] [S5] |
| OpenAI Codex CLI | `codex plugin marketplace add ./local-marketplace-root` is a documented form. The marketplace file lives at a root, and each plugin `source.path` must start with `./` and stay inside that root. | Adding the marketplace is a shell command. Installing a plugin from a local marketplace is documented only through the ChatGPT desktop app. A non-interactive plugin install path was not documented. | read (add form); unverified (non-interactive install) | [S8] |
| Gemini CLI | `gemini extensions install <source>` accepts "GitHub or local paths" (the page shows only a GitHub example). `gemini extensions link <path>` creates a symlink from a development directory into the extensions directory, so edits apply without reinstalling. `--consent` is an install flag. | Yes, shell commands. | read | [S9] [S10] |
| Google Antigravity CLI | `agy plugin install </path/to/local/plugin>`. The interactive form is `/plugin install <local-path>`. A git form is `agy plugin install https://github.com/<owner>/<repo>`. Marketplace installs need an active `agy` sign-in. | Yes, shell commands. Marketplace installs need sign-in. | read | [S12] |
| Cursor | Plugins load from `~/.cursor/plugins/local`. The docs describe copying a folder there or symlinking a repo. A plugin is a folder with `.cursor-plugin/plugin.json`. | Unverified. | search-only (path and layout); unverified (install method) | [S18] [S19] |
| VS Code GitHub Copilot (agent mode) | Agent plugins install from a marketplace chosen in the Agent Customizations "Browse" view. Unlisted marketplaces are added through "Configure Marketplaces." A local-path install was not documented on the fetched page. | Unverified. | read (marketplace UI); unverified (local path) | [S13] |
| Windsurf | No official plugin marketplace or install command for Cascade was found. Official docs cover the Windsurf IDE extension for VS Code and JetBrains. | Not applicable. | search-only (no Cascade marketplace found) | [S28] |
| Kiro | Powers install from kiro.dev/powers or from a public GitHub or GitLab URL. The CLI form is `/powers install <name>` in chat and `kiro-cli powers uninstall <name>`. Kiro also supports the Agent Plugins `plugin.json` format and the legacy `POWER.md` format. A local-path install was not confirmed. | Unverified. | search-only | [S27] |

Two relevant facts about Claude Code. A marketplace added from a local path loads its relative-path plugins from the source directory. Edits take effect at the next session start or on `/reload-plugins`, with no version bump needed (read, [S5]). A plugin cannot declare components outside its own directory (read, [S5]).

---

## 2. Version pinning, and dependencies or minimum versions on external binaries

| Harness | Version pin | Plugin depends on another plugin | Minimum harness version | Declares an external binary | Mark | Source |
|---|---|---|---|---|---|---|
| Claude Code | `version` in `plugin.json`. A set version keeps users on that version until it changes (read). Git-backed marketplace sources can pin a `ref` or `sha` (read, referenced from the marketplace page). | Yes. `dependencies` in `plugin.json`, as bare names or `{name, version, marketplace}` objects with semver ranges (read). Ranges resolve against git tags named `<plugin>--v<version>` (read). | Yes. `engines: { "claude-code": ">=2.1.400" }` (read). | No field declares an external binary (read). Executables in a plugin's `bin/` go on the Bash tool's PATH (read). Node packages install from a lockfile (read). | read | [S2] [S5] [S6] |
| OpenAI Codex CLI | Marketplace source pins with `--ref` or `sha` for `git-subdir` sources (read). `codex plugin marketplace upgrade` refreshes sources (read). | No dependency field is documented (read). | No minimum-version field is documented (read). | Not documented (read). | read | [S8] |
| Gemini CLI | `gemini extensions install ... --ref <branch, tag, or commit>` (read). `version` in `gemini-extension.json` (read). | Not documented (read). | Not documented (read). | Not documented (read). Consent is not re-requested when only `version` changes (read). | read | [S9] |
| Google Antigravity CLI | `version` in the plugin manifest exists (read). Pinning behavior is not documented. | Not documented (read). | Not documented (read). | Not documented (read). Stdio MCP servers are local-only (read). | read (field exists); unverified (behavior) | [S12] |
| Cursor | Unverified. | Unverified. | Unverified. | Unverified. | unverified | [S18] |
| VS Code GitHub Copilot | Unverified. | Unverified. | Unverified. | Unverified. | unverified | [S13] |
| Windsurf | Unverified. | Unverified. | Unverified. | Unverified. | unverified | n/a |
| Kiro | Unverified. | Unverified. | Unverified. | Unverified. | unverified | [S27] |

The Claude Code version fields matter most for the question. `engines.claude-code` lets a plugin declare the harness version it runs on. It does not let a plugin declare the version of the `akka` binary. No harness reviewed here offers a manifest field for an external CLI binary.

---

## 3. MCP prompts and resources

| Harness | MCP prompts exposed as commands | Argument support | MCP resources via @-mention | Handles prompt list-change notifications | Mark | Source |
|---|---|---|---|---|---|---|
| Claude Code | Yes. Each prompt is listed as `/servername:promptname (MCP)`. Typing `/mcp__servername__promptname` also runs it. Server names are sanitized (non `[A-Za-z0-9_-]` characters become `_`). A server named `anthropic-skills` is reserved, so its prompts do not appear. | Yes, space-separated tokens (`/mcp__github__pr_review 456`). | Yes. `@server:protocol://resource/path`. | Interactive sessions refresh prompts and resources on `list_changed`. `-p` runs and the Agent SDK refresh only the tool list. | read | [S3] |
| OpenAI Codex CLI | Not documented on the plugin page. | Not documented. | Not documented. | Not documented. | unverified | [S8] |
| Gemini CLI | Yes. Prompts appear as slash commands named after the prompt. The example shows no server prefix (`/poem-writer`). The docs do not state whether a server prefix is added when two servers share a prompt name. | Named (`--title="x"`) and positional (`"x" reverent`) arguments. | Yes. `@server://resource/path`. The CLI calls `resources/read` on submit. | Not documented. Discovery is described at startup only. | read | [S11] |
| Google Antigravity CLI | Not documented. Skills are invoked as `/<skill-name>`. MCP tools are namespaced `<plugin-name>_<server-name>`. | Not documented. | Not documented. | Not documented. | read (skills and tool naming); unverified (MCP prompts) | [S12] |
| Cursor | Unverified. | Unverified. | Unverified. | Unverified. | unverified | [S18] |
| VS Code GitHub Copilot | Skills supplied by an MCP server appear as `/<server>:<skill>`. The page says to type `/` to see "available skills and prompts." It does not say MCP prompts become slash commands. Skills-over-MCP is marked experimental. | Not documented. | Not documented. | Not documented. | read (skills over MCP, `/` menu); unverified (MCP prompts) | [S13] [S21] |
| Windsurf | Unverified. | Unverified. | Unverified. | Unverified. | unverified | n/a |
| Kiro | Unverified. | Unverified. | Unverified. | Unverified. | unverified | n/a |

Note on Gemini CLI: its own extensions page carries a banner that the CLI "was replaced by Antigravity CLI on June 18th, 2026" for unpaid-tier and Google One users (read, [S10]). The MCP page above is the Gemini CLI page. Any Gemini column in a decision should note that Antigravity is the successor.

---

## 4. Agent Skills (SKILL.md) support and locations

| Harness | SKILL.md supported | Locations | Mark | Source |
|---|---|---|---|---|
| Claude Code | Yes. Follows the Agent Skills open standard, with Claude Code extensions. | Enterprise managed directory, `~/.claude/skills/<name>/SKILL.md` (personal), `.claude/skills/<name>/SKILL.md` (project), nested `<subdir>/.claude/skills/`, `--add-dir` directories, and plugin `<plugin>/skills/<name>/SKILL.md`. Plugin skills are namespaced: `/<plugin>:<skill>`. | read | [S4] |
| OpenAI Codex CLI | Yes for plugins. Skills ship from the plugin root `skills/<skill-name>/SKILL.md`. | Plugin root only on the documented page. User and project locations were not confirmed. | read (plugin); unverified (user and project) | [S8] |
| Gemini CLI | Extensions can include skills. Consent is re-requested when skills change (read). | Path not confirmed on the fetched page. | read (feature); unverified (path) | [S9] |
| Google Antigravity CLI | Yes. Skills are invoked as `/<skill-name>`. Sources conflict on layout. A Google codelab describes a `skills/` folder. The official plugin page lists skills as optional and does not document a `skills/` directory. | Plugin install location: `~/.gemini/config/plugins/<plugin_name>/` (CLI); `.agents/plugins/` (workspace, app or IDE). | read (location); unverified (`skills/` directory name) | [S12] |
| Cursor | Agent Skills and Cursor plugins bundle skills. | Unverified. | search-only | [S18] [S19] |
| VS Code GitHub Copilot | Yes. A skill is a directory with `SKILL.md`, `name` and `description` frontmatter. | Search snippets list `.github/skills/`, `.claude/skills/`, `.agents/skills/` (project) and `~/.copilot/skills/` (user). The fetched official page did not list these paths. | read (format, slash menu); search-only (paths) | [S13] [S20] |
| Windsurf | Unverified. | Unverified. | unverified | n/a |
| Kiro | Yes. Powers are the Kiro unit, and Agent Plugins `plugin.json` is also supported. | Unverified. | search-only | [S27] |

---

## 5. Update delivery and session-start hooks

| Harness | Update delivery | Session-start hook from a plugin | Mark | Source |
|---|---|---|---|---|
| Claude Code | Marketplaces with auto-update on refresh after the first message, with a random delay of up to ten minutes. Auto-update is on by default for Anthropic's official marketplace and off for other marketplaces. It can be set per marketplace with `autoUpdate`. Manual form: `claude plugin update`, then `/reload-plugins`. New versions load on the next launch. | Yes. `SessionStart` is a hook event that fires when a session begins or resumes. Matchers include `startup`, `resume`, `clear`, `compact`. Plain stdout on exit 0 is added to Claude's context. Plugin hooks live in `hooks/hooks.json` and merge with user and project hooks when the plugin is enabled. Plugin `SessionStart` support is implied but not stated explicitly on the page read. | read | [S5] [S7] |
| OpenAI Codex CLI | No auto-update is documented. Manual: `codex plugin marketplace upgrade`. The desktop app reloads local plugins on restart. | Lifecycle hooks exist only for manually installed desktop plugins, and they are not eligible for the public directory (read). | read | [S8] |
| Gemini CLI | Manual: `gemini extensions update <name>` or `gemini extensions update --all`. An `--auto-update` install flag exists, with behavior not documented. Changes apply after a CLI restart. | Hooks live in `hooks/hooks.json`. The page names no event names, so `SessionStart` for extensions is unconfirmed. | read (update); unverified (hook events) | [S9] |
| Google Antigravity CLI | Not documented. | Plugins can include lifecycle hooks (read). Event names not documented. | read (hooks exist); unverified (events, updates) | [S12] |
| Cursor | Unverified. | Search snippet says Cursor plugins can bundle hooks, while Agent Plugins (the open standard) cover only skills and MCP servers. | search-only | [S18] [S19] |
| VS Code GitHub Copilot | Unverified. | Unverified. | unverified | [S13] |
| Windsurf | Unverified. | Unverified. | unverified | n/a |
| Kiro | Unverified. | Unverified. | unverified | [S27] |

For the version-check question: Claude Code is the only harness reviewed here that documents a session-start hook from a plugin with stdout returned to the model. A plugin SessionStart hook could run `akka --version` and compare it with a pinned value. The hook would read the local binary, so it would not need a network call. The Claude Code plugin hook would fire at every session start, so the check should be fast.

---

## Precedent: developer CLIs that ship or write AI-agent context

| CLI | What the CLI does | What ships where | How versions are kept aligned | Mark | Source |
|---|---|---|---|---|---|
| Stripe CLI | `stripe agent setup` detects installed agent harnesses (Claude Code, Codex, Cursor, Grok, Kiro, OpenClaw) and installs the matching Stripe plugin, skills, and MCP server. Flags: `--client <name>`, `--force`, `--json` (print planned actions without changes), `--status`, `--skills`, `--skills-scope local|global`, `-y`. Plugin pages gate the feature at Stripe CLI v1.43.3 or later. `stripe docs` reads Stripe docs from the CLI. | Plugins are installed into each harness through its own plugin command (for example `claude plugin install stripe@anthropic-plugin-directory`, `codex plugin add stripe@openai-curated`). Skills go to the project (`local`) or home (`global`). | Agent plugins "automatically configure the Stripe MCP server, install our skills, and make sure they're up to date." Script installs of the CLI enable CLI auto-update by default. Manually installed skills do not auto-update; `npx skills update -y` updates them (search-only). | read (setup and plugin pages); search-only (manual skills update) | [S14] [S15] [S26] |
| Nx | `npx nx configure-ai-agents` sets up the Nx MCP server, agent config files (AGENTS.md, CLAUDE.md, and others), and agent skills. Non-interactive form: `--agents <list> --no-interactive`. Check form: `--check=all`. Claude Code gets skills through a plugin; other agents get them copied into the workspace. | Files are written into the workspace. Skills are copied, except for Claude Code, where they come from a plugin. | The generator has a `packageVersion` option that defaults to `latest` (search-only). The page does not state whether re-runs are safe or how skill versions track the Nx CLI version (read). | read (commands, targets); search-only (`packageVersion`) | [S16] [S26] |
| Angular CLI | `ng mcp` is described in search snippets as printing config. The official MCP page does not mention `ng mcp`. It tells the user to hand-write `mcpServers` entries that run `npx -y @angular/cli mcp` in `.cursor/mcp.json`, `.antigravity/mcp.json`, and `.vscode/mcp.json`. Flags `--read-only` and `--local-only` limit which tools register. | The server is started by the host from the npm package. The CLI writes no files, per the official page. Default tools include `search_documentation`, `list_projects`, and `devserver_start`. | No explicit statement. The server runs from `npx @angular/cli`, so its version tracks whichever `@angular/cli` npx resolves. That last point is an inference from the config, not a documented claim. The server exposes a "version-aligned" best-practices tool (read). | read (config, flags, tools); unverified (`ng mcp` behavior) | [S17] |
| Firebase CLI | Firebase docs describe skills as the instruction layer, installed per agent (for example `npx skills add firebase/agent-skills --agent=cursor`). The Claude Code plugin installs skills and the MCP server. The MCP server is `npx -y firebase-tools@latest mcp`. It exposes a `firebase:init` MCP prompt (shown in Gemini CLI as `/firebase:init`). | Skills and MCP config are installed by a separate skills CLI or plugin, not by `firebase init` (search-only; no official page tied `firebase init` to agent setup). | Version set by `@latest` in the MCP config (search-only). A third-party mirror of the source lists an `mcp` experiment flag (unverified, not an official page). | search-only | [S22] [S23] |
| Supabase CLI | Skills install with the `skills` CLI at project scope by default (`npx skills add supabase/agent-skills --all`). The Claude Code plugin is installed with `claude plugin marketplace add supabase/agent-skills` and `claude plugin install supabase@supabase-agent-skills`. The plugin bundles the MCP server and the skills. | Skills are committed into the repository at project scope. The Supabase CLI itself was not shown to write them. | Not documented on the search snippet. | search-only | [S24] [S25] |

What the precedents show:

1. Stripe is the closest match to the question. Its CLI is the entry point, it detects harnesses, and it hands the plugin install to each harness's own plugin command. Its CLI has a stated minimum version for the plugin. The plugin then updates itself. That split (CLI detects and installs, plugin updates itself) is the pattern most like the one being asked about.
2. Nx writes files into the workspace from its CLI and has a generator option that pins a package version. Its skill-version alignment is not documented.
3. Angular avoids writing files. The host config runs the CLI-shipped server through `npx`, so the version comes from npm.
4. Firebase and Supabase ship skills through separate skills installers and plugins. Neither was shown to tie skills to the CLI binary version.

---

## Source list

Primary pages were fetched unless marked search-only.

- [S1] https://code.claude.com/docs/en/plugin-marketplaces (read)
- [S2] https://code.claude.com/docs/en/plugins-reference, which renders the plugin manifest reference (read)
- [S3] https://code.claude.com/docs/en/mcp, sections "Use MCP prompts as commands" and "Reference MCP resources" (read)
- [S4] https://code.claude.com/docs/en/skills (read)
- [S5] https://code.claude.com/docs/en/plugins/loading (read)
- [S6] https://code.claude.com/docs/en/plugins/dependencies (read)
- [S7] https://code.claude.com/docs/en/hooks (read; the plugin SessionStart detail is implied, not stated)
- [S8] https://developers.openai.com/codex/plugins/build (read)
- [S9] https://geminicli.com/docs/extensions/reference/ (read)
- [S10] https://geminicli.com/docs/extensions/ (read; includes the Antigravity replacement banner)
- [S11] https://geminicli.com/docs/tools/mcp-server/ (read)
- [S12] https://antigravity.google/docs/plugins/?tab=cli (read; redirected from antigravity.google/docs/cli/plugins)
- [S13] https://code.visualstudio.com/docs/agent-customization/agent-skills (read)
- [S14] https://docs.stripe.com/agents/plugin (read)
- [S15] https://docs.stripe.com/cli/agent/setup (read, partial page)
- [S16] https://nx.dev/docs/getting-started/ai-setup (read)
- [S17] https://angular.dev/ai/mcp (read)
- [S18] https://cursor.com/docs/plugins (redirected to a non-Cursor domain; not followed; search-only)
- [S19] Cursor plugin search results, cursor.com docs and forum "Cursor 2.5: Plugins" (search-only)
- [S20] https://code.visualstudio.com/docs/agents/reference/agent-skills-reference (search-only)
- [S21] https://techcommunity.microsoft.com/blog/azuredevcommunityblog/skills-over-mcp-are-now-available-in-vs-code/4574580 (search-only)
- [S22] https://firebase.google.com/docs/cli/mcp-server (search-only)
- [S23] https://firebase.google.com/docs/ai-assistance/build-with-ai (search-only)
- [S24] https://supabase.com/docs/guides/ai-tools/ai-skills (search-only)
- [S25] https://supabase.com/docs/guides/ai-tools/plugins (search-only)
- [S26] https://nx.dev/reference/core-api/nx/generators/set-up-ai-agents (search-only)
- [S27] https://kiro.dev/docs/powers/installation/ (search-only)
- [S28] https://docs.windsurf.com/plugins (search-only)

Every claim in this file rests on a source above. Claims marked unverified have no primary source.
