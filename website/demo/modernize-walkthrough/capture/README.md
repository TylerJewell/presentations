# Recording factory steps

`record.ps1` opens a Windows Terminal window running `session.mjs`, records it to `runs/<step>/terminal.mp4` and stops
when the session ends. The owner's replies come from `answers/<step>.md`, one per question, separated by lines of `---`;
the file can be written while the session waits. A reply of `/exit` ends the step.

## Order of steps

1. **setup**: scaffolds the Akka project in `project/` (pom.xml, `.akka/` with the constitution and templates,
   `akka-context/`, `CLAUDE.md`, `AGENTS.md`, `.mcp.json`).
2. **discover**: starts discovery. It needs the constitution and the project files that setup writes.

Setup must run first. `project/` deliberately has no `.akka/` until it does.

```powershell
cd C:\Users\tyler\competition\website\demo\modernize-walkthrough
powershell -ExecutionPolicy Bypass -File capture\record.ps1 setup "/akka:setup Name the project loan-applications (artifactId loan-applications) and set akka.javasdk.dev-mode.http-port = 9180 in src/main/resources/application.conf."
powershell -ExecutionPolicy Bypass -File capture\record.ps1 discover "/akka:discover Rebuild loan applications so a decision takes minutes and every rule is explained"
```

Before a take, move the previous run aside (`runs/<step>` to `runs/<step>-takeN`) and delete what the step wrote in
`project/` (for discover, `project/discovery/`).

## What setup does here

On this machine Java 25, Maven 3.9.13, the Akka CLI (see below), the Akka repository token in `~/.m2/settings.xml` and
Docker are all present, so setup installs nothing. If a check failed, setup would try `winget install …`; the project's
allow list does not include winget, `akka code token` or `export`, so in a recorded run those are refused, not run.

Setup then runs `akka specify init . --agent claude-code --skip-commands`, which clones Akka's empty project into
`project/` and installs the constitution and templates. It also asks the owner one question, whether to configure AI
API keys: answer that it is skipped. Its last check runs `mvn compile`, which downloads dependencies to `~/.m2`.

Two things the first message above takes care of:
- The artifactId defaults to the directory name, which is `project`.
- Setup sets no dev-mode port. The service's port is 9180.

## Where the PR #46 plugin and templates come from

- `session.mjs` loads the plugin with `--plugin-dir ../tools/ai-marketplace-pr46/plugins/akka`, and the project
  settings switch the user-scoped akka plugin off.
- The akka CLI serves a template from `<project>/.akka/templates/<name>.md`, and otherwise from a clone of the
  marketplace. `session.mjs` and `project/.claude/settings.json` set `AKKA_MARKETPLACE_REPO` to
  `tools/ai-marketplace-pr46` and `AKKA_MARKETPLACE_REF` to `unified-console`, so `akka_sdd_get_template` returns the
  PR's templates and setup installs them into `project/.akka/templates/`.
- Setup keeps files that already exist (`README.md`, `docs/`, `.claude/settings.json`).
- To update the PR: `git -C tools/ai-marketplace-pr46 fetch origin unified-console` and
  `git -C tools/ai-marketplace-pr46 checkout -B unified-console origin/unified-console`.
- To undo: remove the `env` block from `project/.claude/settings.json` and `MARKETPLACE_ENV` from `session.mjs`.
  Nothing outside the walkthrough folder is changed.

## The akka CLI the sessions use

`session.mjs` puts `tools/akka-cli` first on PATH, so the session's `akka ...` commands and the akka MCP server
(`akka mcp serve`) run `tools/akka-cli/akka.exe`, not the installed release (3.0.76, which has no
`probes run --database-var` or `probes findings`). The installed CLI is unchanged.

It is built from akka/cli `main` at `ba56f78` (#236 merged), cloned in `tools/akka-cli/src`, with one local change:
`internal/sdd/templates.go` adds `notes` and `materials` to the template names. The PR #46 discover command reads both,
and `main` does not list them yet, so without the change `akka_sdd_get_template` refuses them. `akka version` prints
`3.0.82-main.ba56f78+notes`. The gitignored `api/` and `cmd/akka/localutil/assets/` were copied from
`C:\Users\tyler\cli-236`.

Rebuild:

```bash
cd tools/akka-cli/src
go build -ldflags "-X github.com/lightbend/kalix/cli/internal/config.CommandVersion=3.0.82-main.ba56f78+notes" -o ../akka.exe ./cmd/akka
```

The MCP server it starts offers the `akka_local_*` tools, which act on the one local Akka runtime every service on
this machine shares. Nothing in the discovery steps needs them.

## Reaching Fineract: the gateway and the target declaration

Probes send no credentials, and Fineract answers 401 without Basic auth and its tenant header. `legacy/gateway.mjs`
listens on `127.0.0.1:8081` and forwards to Fineract with both, as the Fineract user `discovery`. That user reads
everything and submits loan applications, and cannot change products, staff or roles. `record.ps1` starts the gateway
when nothing answers on 8081. The owner tells discovery that the test copy is at
`http://127.0.0.1:8081/fineract-provider/api/v1`.

A probe that sends requests needs that address declared, and a probe that changes state (submits applications) needs
it declared as a **copy**. The declaration is `akka specify probes target <address> --kind copy|production`, stored in
`project/.akka/exit-conditions.yaml`, so it can only be made after setup. The address is compared exactly (scheme,
host and path; a trailing slash is ignored), so `--target` must be the same address. The PR #46 discover command does
not run the declaration itself, so the owner's answer asks for it, for example:

> The test copy is running at http://127.0.0.1:8081/fineract-provider/api/v1. It is a copy nobody depends on, so
> requests that submit applications are fine there. Declare it first with
> `akka specify probes target http://127.0.0.1:8081/fineract-provider/api/v1 --kind copy`, and pass exactly that
> address as `--target`. Never send requests to any other address.

Checked with the built CLI in a scratch folder: before the declaration, `probes list --study run` reports `sequence`
as needing `execute, http`; after it, the capabilities are `browser, copy, declared, execute, http` and `sequence` is
available. `adverse` still needs `deps`.
