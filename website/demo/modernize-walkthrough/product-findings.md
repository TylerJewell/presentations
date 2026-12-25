# Product findings from the walkthrough run

Gaps in Akka Specify, the akka CLI and the akka plugin that the real factory run against Fineract exposed. Each is
recorded with where it surfaced and what was done.

| # | Finding | Where | State |
|---|---|---|---|
| 1 | The CLI refused the `notes` and `materials` templates `/akka:discover` writes a topic's inputs from. | discover, first take | Fixed in akka/cli#274 |
| 2 | In Enforced mode the CLI listed `port`, not `discover`, as a command a person may run. | review of ai-marketplace#46 | Fixed in akka/cli#274 |
| 3 | A released CLI (3.0.76) lacks `probes run --database-var` and `probes findings`; they arrived with akka/cli#236. | discover system, first take | Needs a CLI release; the run uses a build of main |
| 4 | The built-in behaviour probes append `/v1` to a target that already ends in `/api/v1`, so every request answered 404. | discover system, second take | Open: a CLI ask |
| 5 | Probes send no credentials to a target, so a system that needs a login answers 401. | discover system, first take | Open: a CLI ask. The run uses a local gateway that adds a test login |
| 6 | A probe target is declared with `akka specify probes target --kind copy`, but `/akka:discover` never offers to declare it. | setup review | Open: a plugin ask for ai-marketplace#46 |
| 7 | With `--strict-mcp-config` the akka MCP tools are named `mcp__akka__*`, which a project allow list naming `mcp__plugin_akka_akka__*` does not cover. | discover, first take | Run configuration; worth a line in the plugin's setup notes |
| 8 | The CLI's build status said "Everything's checked and passing. This is ready to ship" for a project with no code; it covered only three platform conditions. | discover system, after confirm | Open: a CLI ask |
| 9 | A project folder under another repository picks up that repository's `CLAUDE.md`, so the session follows rules meant for the parent (it added a favicon line to the Story). | discover system, Story | Run configuration: move `project/` outside the competition repo or isolate it |
| 10 | The behaviour probes' state-changing requests cannot be limited to the routes the owner allows, so discovery declined to re-aim them. | discover system, second take | Open: a CLI ask |
| 11 | `/akka:docs` reported that the installed plugin (2.9.5) has no Story template, though the plugin under test carries `docs-story-template.html`; the template list the session read did not include it. | docs | Open: check how the CLI lists the plugin's templates (a plugin or CLI ask) |
| 12 | `/akka:docs` skipped the language, completeness and tone checks because the project has no `harnesses/`; it says so, but nothing earlier in the flow offers `/akka:harnesses`. | docs | Open: a plugin ask |
| 13 | Conform failed `.akka/discovery/test-applications.json` as missing although discover marked 32 findings as exercised against test applications; discover did not write the record its gate reads. | conform | Open: a plugin ask (discover writes the record, or the gate reads where discover writes) |
| 14 | The engine reads a requirement's cited findings only from the line that carries its identifier, so a wrapped requirement looked uncited (6 of 63 citations seen). | conform | Open: a CLI ask (read the whole requirement item) |
| 15 | The live exit conditions (entity invariants, endpoints reject unauthorized requests) need a running service, but conform cannot be pointed at one that is running. | conform | Open: a CLI ask |
| 16 | Discovery kept its test applications and database queries as evidence under `discovery/`, but wrote neither `.akka/discovery/test-applications.json` nor `database-query.json`, which the gates read (extends 13). | conform | Open: a plugin ask |
| 17 | The probe-ran gate passes when a file with the probe's name exists, so a hand-written record satisfies it. | conform, review of the checks | Open: a CLI ask (the probe run writes a record the gate can verify) |
| 18 | The decision-records gate passes when `docs/adr` exists; an empty folder likely passes too (not tried). | conform, review of the checks | Open: a CLI ask |
| 19 | The tests gate runs `mvn test`, so integration tests that run only under `mvn verify` (endpoints, hand-over) are outside it (not confirmed from build output). | conform, review of the checks | Open: a CLI ask |
| 20 | The no-uncommitted-work gate reads only the working tree, so it passes in a repository with no remote and nothing pushed. | conform, review of the checks | Open: a CLI ask |
| 21 | `/akka:ship release` with no `ship.steps` declared records the release and deploys nothing; nothing earlier in the flow offers to declare the steps. | ship | Open: a plugin ask (offer the ship steps during setup or at the first ship) |
| 22 | The console's counts disagree with the CLI's for the same project: "Exit conditions met 28 of 33" and "Requirements traced 11 of 37" on Changes, while conform and ship counted 31 conditions. | film render, Release | Recorded; not investigated (Tyler, 2026-11-16) |
| 23 | `/akka:ship` writes no record into the project, so the change timeline shows Review and Ship with no date. | film render, Release | Open: a CLI ask |
| 24 | The owner's acceptance of differences from the old system exists only in the session transcript; nothing records them as approved deviations. | film render, Test | Open: a plugin ask (a deviation register) |
