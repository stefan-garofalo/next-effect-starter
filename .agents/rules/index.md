# Rule Registry

Read every rule whose path or task trigger matches the work. Record each activated rule as `pass`, `fail`, or `not-applicable` with evidence in the handoff or work log.

| Id                               | Scope | Path trigger                                                  | Task trigger                                                         | Tags                           | File                                                                   |
| -------------------------------- | ----- | ------------------------------------------------------------- | -------------------------------------------------------------------- | ------------------------------ | ---------------------------------------------------------------------- |
| `root.browser-async-query-cache` | root  | `src/{features,entities,modules,composition,integrations}/**` | add or change a browser data read, a machine actor, or an Effect run | tanstack-query, xstate, effect | [root/browser-async-query-cache.md](root/browser-async-query-cache.md) |
| `wiki.source-material-read-only` | wiki  | `wiki/raw/**`, `wiki/specs/**`                                | ingest, summarize, or reconcile source material                      | wiki, sources                  | [wiki/source-material-read-only.md](wiki/source-material-read-only.md) |
| `wiki.ingest-bookkeeping`        | wiki  | `wiki/content/docs/**`, `wiki/log.md`                         | ingest source material into the wiki                                 | wiki, ingest                   | [wiki/ingest-bookkeeping.md](wiki/ingest-bookkeeping.md)               |
