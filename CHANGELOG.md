# Changelog

## [Unreleased]

## [0.5.0] — 2027-01-02

### Added

- `workflows duplicate WORKFLOW_ID --name NAME` copies a workflow. The copy is unpublished and turned off. It is yours and private unless the body sets `accessConfig`; a service account token's copy has no owner and is shared with the whole organization instead.
- `scopes context SCOPE_ID MESSAGE --draft` composes the latest draft of a scope instead of the published version. It needs edit access to the scope.
- Use `scopes context check-membership SCOPE_ID --item-id ITEM_ID` to check which context items are in a scope's draft or published context.
- `scopes evaluations cases add` and `update` accept `--expected-context-item-id`, repeatable, for the context items a case should retrieve.
- `scopes evaluations results list SCOPE_ID` lists the results of every evaluation run of a scope, one per case per run. Filter with `--trigger` and `--from`.

### Removed

- **Breaking:** `connections load-test-environment`. The test-environment dataset load is no longer available. (CU-86ex5xf3j)

## [0.4.2] — 2026-12-26

### Added

- Patch custom items in bulk, move paths, delete directed relations and prune collections. Preview UID deletion, source deletion or pruning with `--validate-only`. Batch changes return `contextItems` entries with a UID for each affected item.
- Filter custom items by context type.
- `context suggestions approve --accept-changed-sources` applies a suggestion whose `sourceState` is `changed`, meaning text it quotes, or a value it would replace, is no longer in its items. It never overwrites a value that was rewritten; that request still fails.
- Filter Content data assets and counts with `--sensitivity-levels`. Repeat the flag to include multiple levels.

## [0.4.1] — 2026-12-20

### Added

- Use `security finding-counts` to count sensitive and flagged items without loading the full security summary.
- Use `connections workflow-events PLATFORM` to discover Workflow triggers and `connections tree children CONNECTION_ID --object-type repository --allowed-only` to list filter values.
- Create, list, query, edit, and export managed tables with the `tables` commands.
- Manage tenant guidance with `organization tenants list`, `options`, `save` and `save-column`.
- `security tool-access get` and `security tool-access replace` manage separate workspace and personal tool exclusions and report usage in published scopes.

## [0.4.0] — 2026-12-12

### Added

- `context reporting list-data-assets` takes `--parent-path`: with `--connection-id`, it lists the assets one level below that path instead of the connection's top-level assets.
- Request temporary scope access with `scopes access request --duration-minutes`, from one minute to one year. Omit it for permanent access; the duration starts on approval.

### Removed

- **MAJOR:** `llm routing` returns `accountOrder` and `fallBackToModus` instead of `mappings` and `defaultChain`, and `llm replace-routing` is now `llm update-routing`, which saves either or both fields and keeps the one you omit. (CU-z93r0bdqqq)
- **MAJOR:** `organization models get` and `organization models update` are now `llm models get` and `llm models update`. (CU-z93r0bdqqq)
- **MAJOR:** Git sync is removed, and with it the `git status`, `git sync-state`, `git fork-state`, `git connect-fork` and `git disconnect` commands.
- **Breaking:** Pipedream app discovery, account listing, authorization, action categorization and disconnection methods. Use native connections or external MCP servers. Saved Pipedream tool selections are retired. (CU-z93r0bdtf5)
- **MAJOR:** `connections list` returns `rootModel` instead of `selectionModel`, and the connection setup output names `supportsScopedAccess` and `preferencesRequired` instead of `supportsDataSelection` and `selectionRequired`.

### Added

- Workflow webhook configuration, one-time secret generation and rotation, and revocation.
- `context reporting get-filter-counts` takes `--source-kind-context-types`, and its `--data-assets` entries can carry `contextTypes`; `context reporting list-data-assets` takes `--include contextTypeCounts`.
- Graph commands accept `--scope-id` to identify a published scope's nodes while preserving the surrounding graph. `context graph get-scope-membership` checks already loaded nodes without fetching the graph again.
- `context reporting get-filter-counts` takes `--source-kinds` and `--exclude-context-types`; `context reporting list-data-assets` takes `--exclude-context-types`.
- Integration setup requirements, credential testing and connection creation, hosted authorization and additional authentication, including Pipedream apps and MCP servers.
- Use `scopes write-approvals` and `scopes set-write-approval` to read or change your persistent per-tool approvals for a scope; workflows use their owner’s saved approvals. For other chats, resume with `--auto-approve-conversation --auto-approve-tool NAME`. Dispatcher tools accept an explicit operation.

- Context item actions for typed creation, partial editing and authorized subtree deletion without a scope.
- Scope context item tools: list, fetch, create user or custom content, edit and delete with caller permissions, including immediate access to newly created items.
- Scope access requests let members request Use or Manage, and owners immediately grant individual access on any scope while preserving access for other people and groups.
- Request, accept, cancel or decline ownership transfers for custom assistants and their connected scopes together. Personal assistants remain non-transferable.

### Added

- Run parameterized, read-only openCypher with `context graph query`; receive result rows, visualization nodes and relationships, and truncation metadata.
- Resume reads that need a fresh caller credential with `reauthorize` and the interrupt ID from `authorization_required`, separately from write approvals.
- Edit your own comment text with `context artifact-comments update`, supplying the message ID, its current text, and replacement text.
- Fork a conversation at a selected message with `conversations fork`, including chats shared with you.
- Read connection status, manage connection access, start connection discovery with `connections start-discovery CONNECTION_ID` (the server picks the connection's platform), and inspect credential-free LLM and directory synchronization metadata.

## [0.3.0] — 2026-12-06

### Added

- Target one pending action with `--interrupt-id` in `runs resume` and `context suggestions resume`; other actions remain pending.
- List shared conversations and recipients, and share or revoke conversation access with the `conversations` commands.
- Browse connection workspace trees, discover and invoke integration actions, and generate text completions.
- Read Context reports and graphs, manage organization learnings and artifact editions, and work with dashboard alerts and queries through the `context` commands.
- Discuss a Context suggestion and answer its pending approval with `context suggestions discuss` and `context suggestions resume`.
- Read connection and Git synchronization status, manage connection access, and inspect credential-free LLM and directory synchronization metadata.
- Get user activity and the service accounts active in a usage window.
- Manage a workflow's inbound email address, including rotation, disabling delivery, re-enabling delivery and revoking the previous address.
- List, approve, dismiss and undo context suggestions through `modus context suggestions`.

- **Added:** `audit-events list` shows your organization's audit log (owners and admins), filterable with `--from`, `--to` and `--resource`.
- **Added:** `audit-events list` and `audit-events count` accept `--outcome success|failure` to show only succeeded or failed requests.

### Changed

- Connection access grants `use` and `manage` separately once separate grants are enabled for your organization: `connections update-access` with `{"use": true, "manage": false}` then grants Use only (until then it is stored as both), `{"use": false, "manage": true}` is stored as both, and the update returns 400 unless a group with members keeps `manage` and you keep it too. `connections views` items carry `canManage`; an item with `accessDenied: false`, no `error` and `canManage: false` returns `settings: {}`; denied and `error` items carry no `settings`.

- **Changed — breaking (pre-1.0):** the scope selection commands call `POST /scopes/{id}/apply-selection`. The server removed `POST /scopes/{id}/apply-selection-ops`, so every earlier CLI version gets a 404 on them until it upgrades. Release the CLI after the server.
- **Changed — breaking (pre-1.0):** `context custom-items create-relations` calls `POST /context/custom-items/relations/batch`; an earlier CLI version cannot create relations once the server removes `POST /context/custom-items/relations`. Release the CLI after the server.
- **Changed — breaking (pre-1.0):** `context files upload` and `upload-from-url` call the `/batch` bulk routes. The server removed `POST /context/files/upload-urls` and `POST /context/files/upload-from-urls`, so every earlier CLI version gets a 404 on bulk upload until it upgrades. Release the CLI after the server.
- **Changed:** `scopes supervision set`, `scopes supervision set-active`, and `scopes update` manager moves exit with an HTTP 422 error when they add a missing, deleted, or inaccessible subordinate scope. Existing subordinate entries can still be kept or removed.
- **Changed — breaking (pre-1.0):** `context custom-items create-relations` rejects the system-managed relation types `mentions` and `defines`.
- **Changed — breaking (pre-1.0):** `context custom-items create-relations` rejects the system-managed relation types `duplicates`, `contradicts` and `refers_to`.
- **Changed — breaking (pre-1.0):** `context custom-items create-relations` rejects `overlaps`, which is reserved for system-managed learning links.

### Removed

- **Removed — breaking (pre-1.0):** `context artifacts get-download`, `context artifacts get-version-download`, `context reporting get-image-preview` and `scopes conversations upload-content` call `POST` endpoints; the old `GET` endpoints are gone, so an older CLI gets a 404 from them. Upgrade the CLI.
- **Removed — breaking (pre-1.0):** `context artifacts set-version-pin` takes `KIND ID` arguments; the endpoint it called is gone, so every earlier CLI gets a 404 on it until it upgrades. Release the CLI after the server.
- **Removed — breaking (pre-1.0):** `context artifacts move` and `context artifacts delete` take `KIND ID` arguments, and `context reporting refresh-coverage` takes the connection id as an argument; the endpoints they called are gone, so every earlier CLI gets a 404 on them until it upgrades. Release the CLI after the server.
- **Removed — breaking (pre-1.0):** `context reporting clear-item-error`; the endpoint is gone. `context reporting clear-item-errors` clears a context type across the organization only; run `context reporting clear-connection-errors CONNECTION_ID` to clear a connection's context type (omit `dataPath`) or one row (include `dataPath`).
- **Changed — breaking (pre-1.0):** `git connect-fork` takes the connection id as an argument, and `context custom-items batch-delete` calls the new `sources/{sourceId}/delete` route, so every earlier CLI gets a 404 on both until it upgrades. Release the CLI after the server.
- **Removed — breaking (pre-1.0):** `workflows interfaces delete-all`; the endpoint behind it is gone. Run `workflows interfaces delete` for each interface.
- **Removed — breaking (pre-1.0):** `connections selections`; the endpoint is gone.

## [0.2.13] — 2026-11-21

### Added

- **Added:** `context custom-items batch-delete --source-id <id>` soft-deletes custom context items by source key (optionally narrowed with `--collection-id` / `--external-id`). Integration-derived items are never affected. By default only the targeted node is removed — `--kind` disambiguates an entity from its samples at the same path, and `--cascade` also removes everything beneath it. Processes up to 1000 items per call; when more remain it prints a `--cursor` to continue.
- **Added:** `context custom-items list` takes `--source-id`, `--collection-id` and `--external-id` to restrict a listing to one source, collection or entity and everything beneath it.
- **Added:** `scopes create|update` toolsets take `<platform>.personal = { actions, rules? }` beside `byConnection` on platforms people connect personally (Gmail, Google Calendar, Google Drive and others): the actions run on the personal connection of whoever runs the scope, never on someone else's. A personal connection's UUID in `byConnection` now returns 422 (exit 3); a personal connection the scope already holds there still saves.

### Changed

- **Changed:** a workflow created without `accessConfig` (`workflows create`) is now private, with no group grants and no invitees; its creator can share it later. Pass an `accessConfig` with `visibility: 'shared'` for the previous behaviour. A service account token that omits it still creates the workflow shared with the whole organization. Existing workflows are unchanged.
- **Changed:** In table output, `scopes conversations list` shows an `ownedByCaller` column. A conversation you did not take part in shows only who took part and when, and `scopes conversations get` on it exits with not found, whatever your role.

### Removed

- **Removed — breaking (pre-1.0):** `context custom-items create-relations` relations no longer take `content`; one that sends it fails with 400 (exit 3). Use `edgeProperties` for a flat map of primitives or primitive arrays; omitting it replaces the map with `{}`.
- **Removed — breaking (pre-1.0):** `scopes get` and `scopes list` print each scope's `connectionSet` as one entry per connection, `{ connection_id, preferences }`, without `path` or `context_enabled`; an entry with `preferences` can be sent back unchanged in `scopes update` (drop a deleted connection's entry, which has none, first). `scopes create|update` entries and `scopes selection-ops apply` `setConnectionPreferences` ops no longer take `context_enabled` / `contextEnabled`: `false` fails with 400 (exit 3), `true` is ignored.
- **Removed — breaking, CU-z93r0b8wwz:** implicit integration toolset binding and retired layouts. `scopes create|update` JSON must use `{ <platform>: { byConnection: { <lowercase connection UUID>: { actions: [...], rules? } } } }`. SQL uses its platform key (for example `postgresql`) with `actions: ["query"]`. The API rejects flat `{ actions }`, integration action arrays, `scope` encodings and a top-level `personal` key (the per-platform `<platform>.personal` slot is accepted, see above), action suffixes, `sql_runner`, `looker_bi`, `langfuse_observability` and `*_analytics` with 422, including unchanged stored entries. General tools, MCP, Pipedream and Coding are unchanged. The CLI forwards toolsets without translating them; `scopes create --example` now shows per-connection SQL grants.

## [0.2.12] — 2026-11-14

### Added

- **Added:** `context items query "<sql>"` runs one read-only SQL statement over the `context_items` table and prints its rows (`--pretty` for a table). It sees only the items you can read. `--max-rows` lowers the 1,000-row limit; the output says when rows were cut. Off by default per organization.
- **Added:** `scopes selection-ops apply` applies selection changes to a scope. Pass `--file` or `--body -` with `ops` using `setConnectionPreferences` and `removeConnection`. `--validate-only` runs the same checks and prints the scope that would be saved, without writing; that output carries `validateOnly: true` and a committed one does not, so a preview still needs a second call to save.

### Removed

- **Removed — breaking (pre-1.0):** `scopes create|update` JSON sends each `connectionSet` entry as `{ connection_id, preferences, context_enabled? }`; an entry with `path` or without `preferences` fails with 400 `legacy_entry` (exit 3). `scopes selection-ops apply` no longer takes `selectRoot`, `deselectRoot` or `setRootDeepRules`: use `setConnectionPreferences`, and `removeConnection` to remove a connection. `scopes get` still prints one row per included path, so turn it into one entry per connection before you send it back.

## [0.2.11] — 2026-11-08

### Added

- **Added:** a scope from `scopes list` or `scopes get` includes `generatedDescription` (`string` or `null`), the summary written for the scope. Null when none has been written.
- **Added:** `scopes list|get` and `workflows list|get` take `--view active|draft|published`. `published` is the published version you can use. For workflows it is also type workflow only.
- **Added:** `scopes mcp-exposure-catalog <id>` lists the tools a scope can expose to MCP clients. `--file` or `--body -` previews unsaved edits: each field you send (`toolset`, `connectionSet`, `mcpToolExposure`) replaces that field of the stored draft for this call, and fields you leave out keep their stored values. With neither, the stored draft is used. Nothing is saved.
- **Added:** a failed command prints a `traceId:` line under `requestId:`; quote both to support. Every request carries a W3C `traceparent`, which names the call even when it never reached Modus.
- **Added:** `context items access update <uid> --file|--body -` replaces who can view and manage a note, saved query, link or uploaded file.
- With `--json`, every streamed event carries `id`, its SSE event id, when the server sends one; pass it to `runs stream --last-event-id` to resume after that event.
- **Added:** `scopes evaluations cases add|update|delete` adds, changes, or removes one evaluation case. Omit `--case-id` on add and one is assigned. `delete` asks for confirmation unless `--yes` is passed. An empty `--task` is allowed. An update with neither field is rejected.

### Changed

- **Changed — breaking (server), CU-z93r0b9hub:** MCP tool exposure keys name a connection. `toolset:<connectionId>` exposes every tool granted on that connection, now and later, and never another connection's; `toolset_action:<platform>:<connectionId>:<action>` exposes one tool, a SQL connection's query tool included (`toolset_action:postgresql:<connectionId>:query`). `toolset:<platform>`, `data_connection:` and `data_connection_tool:` keys are retired: a stored `toolset:<platform>` key became the `toolset:<connectionId>` key of each connection the scope grants on that platform, a stored `data_connection:` key on a SQL connection became that connection's `toolset:<connectionId>`, and a retired key naming no such connection was removed, and `scopes mcp-config` adding one returns 422. `scopes mcp-exposure-catalog` lists one row per connection.
- **Changed:** every `--file` and `--body -` command refuses a body that still has a `PLACEHOLDER_*` value, naming each one (exit 3). The `scopes create`, `workflows create` and `context dashboards create` `--example` bodies mark the ids you must supply that way: `scopes create --example` used to print `<connection-id>` and `<context-item-uid>`, which were accepted and deployed as an active scope, and `workflows create --example` named scope `17`.
- **Changed:** `context dashboards create --example` leaves tile positions out (new tiles get default places); set them with `context dashboards layout update`, whose `layout.json` shape the README now shows, with `access.json`.
- **Changed:** an error prints its `code` and `requestId` on stderr, each on its own line under the message; stdout keeps only JSON / NDJSON.
- **Changed:** `runs resume` on a conversation with no approval or connection request pending fails with HTTP 409 `CONFLICT` (exit 1) before streaming, and the conversation stays usable.
- A request body over an operation's size limit fails with 413 and code `PAYLOAD_TOO_LARGE`. Dashboards, a custom context item and a note accept up to 1 MiB, and a custom-items batch up to 8 MiB.
- **Changed — breaking (pre-1.0):** Scope `connectionSet` rows have one shape. `scopes create` and `scopes update` accept each entry only as `{ connection_id, path, preferences?, context_enabled? }`, where `path` is an array of strings, `preferences` an object and `context_enabled` a boolean. An empty path selects the whole connection. Any other field, a non-string path segment or an empty or null `connection_id` is rejected with 400; a null `connectionSet` clears the list. A `scopes get` row can be sent back on update.
- **Changed — breaking (pre-1.0):** a command that sends a POST (for example `scopes create`) no longer re-sends it after a 5xx or a timeout, since the first one may already have run; it fails and you decide whether to retry. GET, PUT, PATCH and DELETE are still retried, every method is retried on 429 or a connection that never opened, and so are the POSTs that only read or set a state (context compose, item lookup, memory search, active-run lookup, run cancel, run interrupt, workflow-action cancel, workflow toggle, ingested-data upload).
- **Changed — breaking (pre-1.0):** `runs interrupt RUN_ID` and `runs edit-queued RUN_ID` require `--message` and take an optional `--session` (default: the run's session from `runs list-active`). Both always failed before. `runs interrupt` prints the new run that carries the follow-up turn (`runId`, `status`); stream it with `runs stream`. On a finished run it starts a follow-up turn.
- Scope `toolset` on create and update is a map of tool key to its configuration. A body shaped `{ "tools": [...] }` is rejected. Unknown keys are rejected.
- Known scope `toolset` values are validated by the API. Integration entries require per-connection grants (see the breaking entry above). `file_publish` retains `{ actions: string[], rules?: { nameMode: "any" | "restricted", allowedNames: string[] } }`. Coding tools retain an array of `{ connectionUid, repoOwner, repoName, branch }`. Invalid nonintegration values return 422 with `toolset.bad_value`; unknown keys use `toolset.unknown_key`. Unchanged stored nonintegration values can still be resent or removed.
- MCP config on `scopes create`, `scopes update`, and `scopes mcp-config` returns the effective config. Core tools are booleans. Tool exposure is version 1 with mode `subset` or `discovery`. A newly added exposure key must be one the scope can expose. A key already stored can be sent again or removed.
- **Changed:** `scopes update` evaluation cases are `{id?, task, expectedOutput}`. Omit `id` on a new case and one is assigned. A repeated `id` is rejected. An empty `task` is allowed.
- Workflow responses declare `trigger`, `workflowStructure`, and `agentSelection` as the published shapes. A non-schedule trigger has `schedule: null`, and a schedule leaves unused cadence fields null. Workflow interface `config` describes Slack and Teams access fields and an empty object for MCP.

### Removed

- **Removed — breaking (pre-1.0):** `workflows create` and `workflows update` no longer take `--guardrail`. Workflows have no guardrails, so every call that set it failed with 400. `scopes create|update --guardrail` is unchanged.
- **Removed — breaking (pre-1.0):** `runs resume` no longer takes a message argument. A resume sends only the decision; the server rejected any non-empty message.
- **Removed:** scope evaluation cases no longer include `createdAt` or `updatedAt`.

### Fixed

- **Fixed:** the published CLI depends on exactly the `@getmodus/sdk` version it was built and tested against, instead of a caret on the latest SDK on npm. A CLI released before its SDK used to install an older SDK and crash in `chat`, `scopes chat` and `context items access update` (`stream.textStream is not a function`, `updateAccess is not a function`).
- **Fixed:** the README shows tokens as `modus_pat_…` and run ids as UUIDs.
- **Fixed (server):** `runs stream --last-event-id` with the id of the run's final event exits at once instead of hanging. A missing scope or workflow says `Scope not found` / `Workflow not found`, with `info.scopeId` / `info.workflowId`.
- **Fixed:** `context compose` and `scopes context` no longer fail after 30 seconds. They now call the agent host (`agent.getmodus.com`, the host `chat` uses), where a compose may run for up to 90 seconds; one still running then fails with `UPSTREAM_TIMEOUT`. Before, a slower compose came back as a 503 and was retried while it was still running.
- **Fixed:** `runs resume`, `runs stream`, `workflows run` and `workflow-actions execute` exit non-zero when the run ends with an `error` or `stream_timeout` frame (exit 1, like a 5xx), instead of 0. With `--json` the frame is still printed to stdout first.
- **Fixed:** `context files upload` of a path that does not exist (or runs through a regular file) exits 3 (invalid input), not 1.
- **Fixed:** `scopes memories update` and `scopes memories delete` of a memory that does not exist exit with the not-found code; with memory off for the organization they reported success.
- **Fixed:** `scopes memories update` prints a confirmation (`{"updated":true,"memoryId":...}`) instead of `null`; the server answers 204 with no body.
- **Fixed:** help and examples use numeric ids. `workflows get` said "id or slug", and examples passed slugs such as `weekly-digest`, which the server rejects with 400.
- **Fixed (breaking, pre-1.0):** `context items values UID` lists the elements of the array at `--content-key-path` in that one item, as `index`/`value` rows. It used to list one row per item of the context type and ignore `UID`; a missing or unreadable item, or one of another `--context-type`, is now not found.

## [0.2.10] — 2026-10-24

### Added

- `connections selections CONNECTION_ID` lists the selectable units on a connection
  (`GET /connections/{id}/selections`). `connections list` may include `selectionModel`.

### Changed

- Scope `interfaces` on `scopes create` and `scopes update` accept only MCP rows (`type` must be `mcp`). Each row has an optional id and name and a config. A row without an id or name is assigned one. Responses return id, type, name, and config.
- Scope `connectionSet` rows must be a selectable unit. `scopes create` and `scopes update` reject a new row whose path is neither the whole connection nor one selectable unit of it, with 422 `root.not_a_root`. A row already stored can stay, and removing it still succeeds.
- Workflow interface `config` for Slack and Teams is `accessMode`, `allowedEmails`, and `availableChannelIds`. An MCP interface accepts no config keys. Invalid config returns 422; sending the stored config back unchanged still succeeds.
- `context custom-items list --search-query` (`GET /context/custom-items`) help describes word
  search: it returns rows that contain every word of the query, case-insensitive.

## [0.2.9] — 2026-10-18

### Added

- Recognise service-account tokens (`modus_sat_…`); `whoami` reports the token `kind` (personal, service or oauth).
- Requests carry `X-Modus-Client: cli`, so usage is attributed to the CLI.
- `context items move UID --destination-folder-uid FOLDER_UID` moves a live file
  or Files folder. An empty `--destination-folder-uid` moves to the Files root.
- `context items list` gains repeatable `--parent-uid`, `--ancestor-uid`, and
  `--connection-id` for generic hierarchy browse. A single empty `--parent-uid ""`
  lists the known-empty root (`connectionIds=files` is the Files root).
- `context files upload` and `upload-from-url` gain `--folder-path` to upload under a root-relative folder.
- Add `scopes interfaces list|add|update|delete` for Slack and Microsoft Teams interfaces on a scope; `delete` asks for confirmation unless `--yes` is passed.

## [0.2.8] — 2026-10-01

### Added

- Add `ingested-data upload` for immutable SQL and HTTP request/response data; it accepts an optional source response status and prints the stored checksum.
- Add `context custom-items create-relations`.
- Add `context dashboards elements list|get|create|update` and `context dashboards layout update`.
- Add `context dashboards list|get|create|delete|update-draft|publish`, `context dashboards versions list|get|restore`,
  `context dashboards snapshots list`, `context dashboards access update`, and
  `context dashboards ownership request|accept|cancel`.
- `conversations list` and `scopes conversations list` gain `--source` and
  `--source-ref` flags to filter by UI surface (e.g. `dashboard_copilot`).

## [0.2.7] — 2026-08-02

### Changed

- Internal changes only.

## [0.2.6] — 2026-08-01

### Changed

- Internal changes only.

## [0.2.5] — 2026-07-28

### Changed

- Internal changes only.

## [0.2.4] — 2026-07-28

### Changed

- Internal changes only.

## [0.2.3] — 2026-07-27

### Changed

- Internal changes only.

## [0.2.2] — 2026-07-27

### Changed

- Internal changes only.

## [0.2.1] — 2026-07-27

### Changed

- Internal changes only.

## [0.2.0] — 2026-07-27

### Changed

- Internal changes only.

## [0.1.4] — 2026-07-27

### Changed

- Internal changes only.

## [0.1.3] — 2026-07-27

### Changed

- Internal changes only.

## [0.1.2]

- Client-facing README pass: logo, badges, tightened copy, and an accurate
  coverage summary in place of the stale "Phase 2 pending" note.

## [0.1.1]

- Fixed the published `0.1.0` tarball's `@getmodus/sdk` dependency, which
  pointed at an unpublished placeholder version and broke `npm install`.

## [0.1.0]

Initial release: auth (`login`/`logout`/`whoami`, including OAuth), scopes,
workflows, context, connections, usage, tools, chat, and run/workflow-action
lifecycle commands — the full public API surface, not just Phase 1. See the
package README for scope and `tests/contract/operation-coverage.ts` for exact
operation coverage.
