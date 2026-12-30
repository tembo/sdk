# Changelog

## [0.46.0](https://github.com/tembo/sdk/compare/v0.45.0...v0.46.0) (2026-12-30)


### Features

* **api:** prepare v938 skill sharing and Bot compaction contracts ([7f3c228](https://github.com/tembo/sdk/commit/7f3c22820150844e4e419ecb19483c4e80932dc9))


### Bug Fixes

* **scalar:** stabilize package metadata for immutable API drafts ([4ac03f8](https://github.com/tembo/sdk/commit/4ac03f8d08c9b93339388603a738aaa8a752e3bf))

## [0.45.0](https://github.com/tembo/sdk/compare/v0.44.0...v0.45.0) (2026-12-29)


### ⚠ BREAKING CHANGES

* **api:** 107 breaking changes to the SDK surface.
    - response-shape `GET /v1/automations/templates→.items[].triggers[].filters` — union variant only in after (breaking: new union arm; breaks exhaustive switches and matches over the union)
    - response-shape `GET /v1/automations/templates/{p}→.triggers[].filters` — union variant only in after (breaking: new union arm; breaks exhaustive switches and matches over the union)
    - response-shape `GET /v1/automations/{p}/triggers→.items[].filters` — union variant only in after (breaking: new union arm; breaks exhaustive switches and matches over the union)
    - …and 104 more breaking changes (see the commit body)

### Features

* **api:** prepare v0.2.937 schema and scanning alert model ([ecb9165](https://github.com/tembo/sdk/commit/ecb91656abf5a9204d163289410f650243630c7c))
* **api:** update SDK surface (158 changes) ([84bd936](https://github.com/tembo/sdk/commit/84bd936805380e20833adb3af8f45f49f6cfad27))

## [0.44.0](https://github.com/tembo/sdk/compare/v0.43.0...v0.44.0) (2026-12-23)


### ⚠ BREAKING CHANGES

* **api:** 193 breaking changes to the SDK surface.
    - response-shape `GET /v1/automations/templates→.items[].triggers[].filters` — union variant only in after (breaking: new union arm; breaks exhaustive switches and matches over the union)
    - response-shape `GET /v1/automations/templates→.items[].triggers[].filters` — union variant only in after (breaking: new union arm; breaks exhaustive switches and matches over the union)
    - response-shape `GET /v1/automations/templates/{p}→.triggers[].filters` — union variant only in after (breaking: new union arm; breaks exhaustive switches and matches over the union)
    - …and 190 more breaking changes (see the commit body)

### Features

* **api:** update SDK surface (512 changes) ([22241c5](https://github.com/tembo/sdk/commit/22241c5ae0ed7bdedaf02c87a6237b1890083a01))
* **sdk:** prepare v0.2.935 waiting and Bot resume contracts ([3ad8eb1](https://github.com/tembo/sdk/commit/3ad8eb1214b7490ab301467f035a83b45a15fc74))


### Chores

* **api:** update SDK repository content ([40b4a92](https://github.com/tembo/sdk/commit/40b4a922b42d6fc7caa21b81bb8db88c2aed6029))

## [0.43.0](https://github.com/tembo/sdk/compare/v0.42.0...v0.43.0) (2026-12-22)


### ⚠ BREAKING CHANGES

* **api:** 290 breaking changes to the SDK surface.
    - response-shape `GET /v1/automations/templates→.items[].triggers[].filters` — union variant only in after (breaking: new union arm; breaks exhaustive switches and matches over the union)
    - response-shape `GET /v1/automations/templates→.items[].triggers[].filters` — union variant only in after (breaking: new union arm; breaks exhaustive switches and matches over the union)
    - response-shape `GET /v1/automations/templates→.items[].triggers[].filters` — union variant only in after (breaking: new union arm; breaks exhaustive switches and matches over the union)
    - …and 287 more breaking changes (see the commit body)

### Features

* **api:** prepare the v0.2.934 SDK contract ([ace34ca](https://github.com/tembo/sdk/commit/ace34ca26fb5a2ba327e7d61fa807cdedd392e65))
* **api:** update SDK surface (586 changes) ([0c83d44](https://github.com/tembo/sdk/commit/0c83d4468132a91277b5e5cfb4e1fd37693417cd))

## [0.42.0](https://github.com/tembo/sdk/compare/v0.41.0...v0.42.0) (2026-12-18)


### ⚠ BREAKING CHANGES

* **api:** 5 breaking changes to the SDK surface.
    - response-shape `GET /v1/organizations/{p}→|OrganizationRetrieveResponse.UnionMember0.capabilities.uploads` — field only in after (review: new required member; breaking if a WebSocket message the caller sends uses this type)
    - response-shape `GET /v1/organizations/{p}→|OrganizationRetrieveResponse.UnionMember1.capabilities.uploads` — field only in after (review: new required member; breaking if a WebSocket message the caller sends uses this type)
    - request-shape `BotUpdateParams.projectId` — `| null/undefined` only in after (review: direction-dependent; read the hunk)
    - …and 2 more breaking changes (see the commit body)

### Features

* **api:** prepare the v0.2.931 SDK contract ([89b32b1](https://github.com/tembo/sdk/commit/89b32b11c176864dee58b074158524aa4f41d552))
* **api:** update SDK surface (19 changes) ([324adc1](https://github.com/tembo/sdk/commit/324adc1a17234c8256b0555f3ee7ea6e9623aa40))


### Bug Fixes

* **bots:** retain valid samples for optional project requests ([9ae7cf7](https://github.com/tembo/sdk/commit/9ae7cf7d9f990e02528b79d5a3bd8eb35b25335a))


### Chores

* **api:** update SDK repository content ([5ec45be](https://github.com/tembo/sdk/commit/5ec45be54586cee87ccce033c452f5e8affe8816))
* **schema:** remove the ineffective operation sample override ([214f016](https://github.com/tembo/sdk/commit/214f0166066ef75facfef45bce4882c8d5d76b37))


### Documentation

* **bots:** preserve a valid named creation example ([6231320](https://github.com/tembo/sdk/commit/6231320e5ca283c02a18ebe168f65aa714d17998))

## [0.41.0](https://github.com/tembo/sdk/compare/v0.40.0...v0.41.0) (2026-12-17)


### ⚠ BREAKING CHANGES

* **api:** 7 breaking changes to the SDK surface.
    - response-shape `DELETE /v1/bots/{p}/icon→.inferenceFallback` — field only in after (review: new required member; breaking if a WebSocket message the caller sends uses this type)
    - response-shape `GET /v1/bots→.items[].inferenceFallback` — field only in after (review: new required member; breaking if a WebSocket message the caller sends uses this type)
    - response-shape `GET /v1/bots/{p}→.inferenceFallback` — field only in after (review: new required member; breaking if a WebSocket message the caller sends uses this type)
    - …and 4 more breaking changes (see the commit body)

### Features

* **api:** update SDK surface (72 changes) ([36354cc](https://github.com/tembo/sdk/commit/36354cce0f6f7bb55048b9202fdecd5bae3c905a))
* **bots:** prepare v929 session draft SDK mapping ([7f5015f](https://github.com/tembo/sdk/commit/7f5015f00ae2bcf6c63ab832090ba7065aac3ad1))


### Bug Fixes

* format release config and use a valid Bot draft fixture ([690f4c6](https://github.com/tembo/sdk/commit/690f4c6dc451e01f8a76e22d51935d70261ee308))

## [0.40.0](https://github.com/tembo/sdk/compare/v0.39.0...v0.40.0) (2026-12-16)


### ⚠ BREAKING CHANGES

* **api:** 450 breaking changes to the SDK surface.
    - response-shape `GET /v1/automations/templates→.items[].triggers[].filters|TemplateListResponse.Item.Trigger.GithubPullRequestReviewThreadFiltersOutput.reviewers` — field only in before (breaking: removed; openedBy, pullRequests, threadActions appeared in its place, likely a rename)
    - response-shape `GET /v1/automations/templates→.items[].triggers[].filters` — union variant only in after (breaking: new union arm; breaks exhaustive switches and matches over the union)
    - response-shape `GET /v1/automations/templates→.items[].triggers[].filters` — union variant only in after (breaking: new union arm; breaks exhaustive switches and matches over the union)
    - …and 447 more breaking changes (see the commit body)

### Features

* **api:** sync the v0.2.928 SDK source schema ([9fb7ac8](https://github.com/tembo/sdk/commit/9fb7ac8e44cf9d96eef2ce26d14172c76d4d7718))
* **api:** update SDK surface (1455 changes) ([4ca2d2e](https://github.com/tembo/sdk/commit/4ca2d2eaf6fa7e1c84660dbdd7c8615a26bca9e4))

## [0.39.0](https://github.com/tembo/sdk/compare/v0.38.0...v0.39.0) (2026-12-16)


### ⚠ BREAKING CHANGES

* **api:** request-shape `BotCreateParams.name` — required in before only (review: direction-dependent; read the hunk)

### Features

* **api:** update SDK surface (31 changes) ([68df302](https://github.com/tembo/sdk/commit/68df3023d6ae5c94d57e6b759308e085ca46698d))
* **bots:** prepare template discovery for v0.2.926 ([21c7c8a](https://github.com/tembo/sdk/commit/21c7c8a50a32e27310861bac1392b298411804b3))


### Bug Fixes

* **examples:** prepare a valid Bot creation sample ([eb1e7aa](https://github.com/tembo/sdk/commit/eb1e7aa0ff732e5c75e15da127bf9010c917116d))


### Chores

* **api:** update generated SDK content ([4a472e7](https://github.com/tembo/sdk/commit/4a472e710c1b759ce86c1a871d0367b14e42adb2))
* **api:** update SDK repository content ([de72ab0](https://github.com/tembo/sdk/commit/de72ab03e1c555962eb9823816ebbdc61384b2c0))

## [0.38.0](https://github.com/tembo/sdk/compare/v0.37.0...v0.38.0) (2026-12-15)


### ⚠ BREAKING CHANGES

* **api:** 2 breaking changes to the SDK surface.
    - response-shape `GET /v1/bots→.items[].runningSessions[].needsInput` — field only in after (review: new required member; breaking if a WebSocket message the caller sends uses this type)
    - response-shape `GET /v1/bots/{p}/messages→.runningSessions[].needsInput` — field only in after (review: new required member; breaking if a WebSocket message the caller sends uses this type)

### Features

* **api:** prepare v0.2.925 Bot MCP server mappings ([0485867](https://github.com/tembo/sdk/commit/04858676c76477d7d5de26802e4b985926c259df))
* **api:** update SDK surface (104 changes) ([02afeb3](https://github.com/tembo/sdk/commit/02afeb34773c91f8af0411b8b854b864b581627c))


### Chores

* **api:** update SDK repository content ([034b517](https://github.com/tembo/sdk/commit/034b517f17aa1c612c7c595a56d9e4fcb2d40bce))

## [0.37.0](https://github.com/tembo/sdk/compare/v0.36.1...v0.37.0) (2026-12-15)


### ⚠ BREAKING CHANGES

* **api:** 21 breaking changes to the SDK surface.
    - enum-values `GET /v1/integrations/providers→.items[].integrationType` — values differ — only after: [pylon], only before: [—] (breaking: new enum value; breaks exhaustive switches and matches)
    - enum-values `GET /v1/integrations/triggers→.items[].integrationType` — values differ — only after: [pylon], only before: [—] (breaking: new enum value; breaks exhaustive switches and matches)
    - enum-values `GET /v1/integrations/{p}/triggers/{p}→.integrationType` — values differ — only after: [pylon], only before: [—] (breaking: new enum value; breaks exhaustive switches and matches)
    - …and 18 more breaking changes (see the commit body)

### Features

* **api:** update SDK surface (401 changes) ([2942e35](https://github.com/tembo/sdk/commit/2942e358ed571fdf49a25fb6ca731a017f191b1b))
* **bots:** map the deployed Bot schema for SDK generation ([5949ada](https://github.com/tembo/sdk/commit/5949ada2207273ac8c96ca4c8210ad3f7f3fd812))


### Bug Fixes

* **sdk:** format the Bot contract test ([853b4fe](https://github.com/tembo/sdk/commit/853b4fe4806daa4f3f5f5172e50a4f01599f03a0))

## [0.36.1](https://github.com/tembo/sdk/compare/v0.36.0...v0.36.1) (2026-12-14)


### Bug Fixes

* **sdk:** verify Scalar-managed npm release workflow ([8306a7f](https://github.com/tembo/sdk/commit/8306a7f0f1f01cdc0cbf70442fc990c44fa612d2))


### Chores

* **api:** update generated SDK content ([def8c7c](https://github.com/tembo/sdk/commit/def8c7c55df18afc1e81dfe0151fffcdc8287b21))
* **sdk:** refresh public OpenAPI for v0.2.922 ([433c6a4](https://github.com/tembo/sdk/commit/433c6a41a90195504829341bdb4aa25f8b34575c))

## [0.36.0](https://github.com/tembo/sdk/compare/v0.35.0...v0.36.0) (2026-12-10)


### ⚠ BREAKING CHANGES

* **api:** 46 breaking changes to the SDK surface.
    - enum-values `GET /v1/folders→.items[].color` — values differ — only after: [amber, brown, emerald, graphite, indigo, lime, magenta, olive], only before: [—] (breaking: new enum value; breaks exhaustive switches and matches)
    - enum-values `GET /v1/pins→.resources[]|PinListResponse.UnionMember3.resource.color` — values differ — only after: [amber, brown, emerald, graphite, indigo, lime, magenta, olive], only before: [—] (breaking: new enum value; breaks exhaustive switches and matches)
    - enum-values `GET /v1/users/{p}/settings→.appSidebarPreferences.botFoldersByWorkspace{}[].color` — values differ — only after: [amber, brown, emerald, graphite, indigo, lime, magenta, olive], only before: [—] (breaking: new enum value; breaks exhaustive switches and matches)
    - …and 43 more breaking changes (see the commit body)

### Features

* **api:** update SDK surface (82 changes) ([f10b775](https://github.com/tembo/sdk/commit/f10b775c48da46a2484a6818335709c98c4669bb))


### Chores

* **sdk:** refresh public OpenAPI for v0.2.918 ([5417861](https://github.com/tembo/sdk/commit/5417861d6c84b845daa1fde3026cbb2535bf8004))

## [0.35.0](https://github.com/tembo/sdk/compare/v0.34.0...v0.35.0) (2026-12-08)


### ⚠ BREAKING CHANGES

* **api:** 46 breaking changes to the SDK surface.
    - enum-values `GET /v1/billing/usage→.items[]|BillingListUsageResponse.UnionMember0.subscriptionInference[].subscription` — values differ — only after: [antigravity], only before: [—] (breaking: new enum value; breaks exhaustive switches and matches)
    - enum-values `GET /v1/integrations/providers→.items[].integrationType` — values differ — only after: [clerk], only before: [—] (breaking: new enum value; breaks exhaustive switches and matches)
    - enum-values `GET /v1/integrations/triggers→.items[].integrationType` — values differ — only after: [clerk], only before: [—] (breaking: new enum value; breaks exhaustive switches and matches)
    - …and 43 more breaking changes (see the commit body)

### Features

* **api:** update SDK surface (109 changes) ([97d8ad1](https://github.com/tembo/sdk/commit/97d8ad132bf5e85e3020a3848de818b69027a3ed))


### Chores

* **api:** sync SDK schema with production ([f1f63e0](https://github.com/tembo/sdk/commit/f1f63e036b2d9c4d6d6461f3df7c9a21abc7e43c))

## [0.34.0](https://github.com/tembo/sdk/compare/v0.33.0...v0.34.0) (2026-12-06)


### ⚠ BREAKING CHANGES

* **api:** 15 breaking changes to the SDK surface.
    - enum-values `GET /v1/organizations/{p}→|OrganizationRetrieveResponse.UnionMember0.currentMembership.permissions[]` — values differ — only after: [budget:read, budget:write], only before: [—] (breaking: new enum value; breaks exhaustive switches and matches)
    - enum-values `GET /v1/organizations/{p}→|OrganizationRetrieveResponse.UnionMember1.currentMembership.permissions[]` — values differ — only after: [budget:read, budget:write], only before: [—] (breaking: new enum value; breaks exhaustive switches and matches)
    - enum-values `GET /v1/organizations/{p}/roles→[].permissions[]` — values differ — only after: [budget:read, budget:write], only before: [—] (breaking: new enum value; breaks exhaustive switches and matches)
    - …and 12 more breaking changes (see the commit body)

### Features

* **api:** map budgets and refresh SDK schema ([b85ebc4](https://github.com/tembo/sdk/commit/b85ebc49177f774ea73cda6a2a3b276e0b67a88d))
* **api:** update SDK surface (91 changes) ([9b17fb1](https://github.com/tembo/sdk/commit/9b17fb16adb9a056a3b033520706b99d5f6ccdb7))

## [0.33.0](https://github.com/tembo/sdk/compare/v0.32.0...v0.33.0) (2026-12-04)


### ⚠ BREAKING CHANGES

* **api:** 1400 breaking changes to the SDK surface.
    - namespace `AgentOptionsInput.AgentOptionsInputItem` — export only in before (breaking: removed; UnionMember0 appeared in its place, likely a rename)
    - namespace `ArtifactCreateParams.Output` — export only in before (breaking: removed; UnionMember0, UnionMember1, UnionMember2 (and 2 more) appeared in its place, likely a rename)
    - namespace `ArtifactCreateParams.Output2` — export only in before (breaking: removed; UnionMember2, UnionMember0, UnionMember1 (and 2 more) appeared in its place, likely a rename)
    - …and 1397 more breaking changes (see the commit body)

### Features

* **api:** update SDK surface (2805 changes) ([7653a07](https://github.com/tembo/sdk/commit/7653a07c635f6cf4fcdb34954b3b6a4d02266439))


### Chores

* **api:** update SDK repository content ([572b3aa](https://github.com/tembo/sdk/commit/572b3aa3356ad14667d25919cebf3cac843107a8))
* **openapi:** sync production schema for v0.2.913 ([afb7ca3](https://github.com/tembo/sdk/commit/afb7ca38ebb664c597509f291681fed036c93ab1))

## [0.32.0](https://github.com/tembo/sdk/compare/v0.31.0...v0.32.0) (2026-12-04)


### Features

* **api:** add operation artifacts.comments.list (+3 more changes) ([084a53c](https://github.com/tembo/sdk/commit/084a53c4ccca30f55c67c5b926c9998ee5e02e76))
* **api:** map artifact comments for SDK generation ([f9513ac](https://github.com/tembo/sdk/commit/f9513ac644401da050bbc4f567a5d19bfefe2a02))

## [0.31.0](https://github.com/tembo/sdk/compare/v0.30.1...v0.31.0) (2026-12-02)


### Features

* **api:** add query param teamId on auditLogs.list (+20 more changes) ([29d639b](https://github.com/tembo/sdk/commit/29d639bc123a3d24d20b499f975754fee74cb235))
* **artifacts:** map public sharing and file output operations ([416e7f0](https://github.com/tembo/sdk/commit/416e7f0841ed69e7e3c30c4b92109dd9ceda1288))


### Bug Fixes

* **sdk:** let Scalar regenerate the package description ([8b6d6ed](https://github.com/tembo/sdk/commit/8b6d6ed485837fc3528ac089a354ac50a8cf687e))
* **sdk:** stabilize generated package metadata during SDK sync ([cb8b3e2](https://github.com/tembo/sdk/commit/cb8b3e25e39e345b0e514c81518657a99e0be8aa))

## [0.30.1](https://github.com/tembo/sdk/compare/v0.30.0...v0.30.1) (2026-11-30)


### Chores

* **openapi:** refresh schema for v0.2.907 ([037b3ed](https://github.com/tembo/sdk/commit/037b3edd2fb327132b30d1f0db6921727bb81c00))

## [0.30.0](https://github.com/tembo/sdk/compare/v0.29.0...v0.30.0) (2026-11-30)


### ⚠ BREAKING CHANGES

* **api:** 28 breaking changes to the SDK surface.
    - Removed operation `agents.list` (`GET /v1/agents`).
    - Removed operation `agents.create` (`POST /v1/agents`).
    - Removed operation `agents.retrieve` (`GET /v1/agents/{agentId}`).
    - Removed operation `agents.update` (`PATCH /v1/agents/{agentId}`).
    - Removed operation `agents.delete` (`DELETE /v1/agents/{agentId}`).
    - Removed operation `agents.templates.list` (`GET /v1/agents/templates`).
    - Removed operation `agents.templates.retrieve` (`GET /v1/agents/templates/{templateName}`).
    - Removed operation `agents.schedules.list` (`GET /v1/agents/{agentId}/schedules`).
    - Removed operation `agents.schedules.create` (`POST /v1/agents/{agentId}/schedules`).
    - Removed operation `agents.schedules.retrieve` (`GET /v1/agents/{agentId}/schedules/{scheduleId}`).
    - Removed operation `agents.schedules.update` (`PATCH /v1/agents/{agentId}/schedules/{scheduleId}`).
    - Removed operation `agents.schedules.delete` (`DELETE /v1/agents/{agentId}/schedules/{scheduleId}`).
    - Removed operation `agents.triggers.list` (`GET /v1/agents/{agentId}/triggers`).
    - Removed operation `agents.triggers.create` (`POST /v1/agents/{agentId}/triggers`).
    - Removed operation `agents.triggers.retrieve` (`GET /v1/agents/{agentId}/triggers/{triggerId}`).
    - Removed operation `agents.triggers.update` (`PATCH /v1/agents/{agentId}/triggers/{triggerId}`).
    - Removed operation `agents.triggers.delete` (`DELETE /v1/agents/{agentId}/triggers/{triggerId}`).
    - Removed operation `agents.runs.list` (`GET /v1/agents/{agentId}/runs`).
    - Removed operation `agents.runs.create` (`POST /v1/agents/{agentId}/runs`).
    - Removed operation `agents.runs.retrieve` (`GET /v1/agents/{agentId}/runs/{runId}`).
    - Removed operation `agents.contentRevisions.list` (`GET /v1/agents/{agentId}/content-revisions`).
    - Removed operation `agents.contentRevisions.retrieve` (`GET /v1/agents/{agentId}/content-revisions/{version}`).
    - Removed operation `agents.contentRevisions.restore` (`POST /v1/agents/{agentId}/content-revisions/{version}/restore`).
    - Removed operation `agents.shares.list` (`GET /v1/agents/{agentId}/sharing`).
    - Removed operation `agents.shares.create` (`POST /v1/agents/{agentId}/sharing`).
    - Removed operation `agents.shares.delete` (`DELETE /v1/agents/{agentId}/sharing/{shareId}`).
    - Removed schema `agent_state`.
    - Removed schema `agent_run_event_payload`.
* **api:** map automations and resource sharing

### Features

* **api:** map automations and resource sharing ([51e7096](https://github.com/tembo/sdk/commit/51e70963b98bd74dd706dc34f15aba5ceea0dad9))
* **api:** remove operation agents.list (+72 more changes) ([ad43741](https://github.com/tembo/sdk/commit/ad4374181ab900d5b2ceff49e501ce18bc1b9bcf))


### Bug Fixes

* **sdk:** align package description with automations ([5323190](https://github.com/tembo/sdk/commit/532319077432d91f7d780c33c01905f021f0a86c))
* **sdk:** verify the regenerated automations client ([fe0c5af](https://github.com/tembo/sdk/commit/fe0c5afde00643f7774ff24eab1dfcc13ab30093))

## [0.29.0](https://github.com/tembo/sdk/compare/v0.28.0...v0.29.0) (2026-11-25)


### ⚠ BREAKING CHANGES

* **api:** 2 breaking changes to the SDK surface.
    - Schema `trigger_filters` shape changed.
    - Schema `trigger_filters_output` shape changed.

### Features

* **api:** update schema trigger_filters (+10 more changes) ([4a5dd2a](https://github.com/tembo/sdk/commit/4a5dd2aaada5eac211e05ec256fe7b25d85e46c5))


### Chores

* **openapi:** refresh snapshot for v0.2.903 and map memories ([77f4564](https://github.com/tembo/sdk/commit/77f45649e6a8deac882c9a0740cf298426599309))

## [0.28.0](https://github.com/tembo/sdk/compare/v0.27.0...v0.28.0) (2026-11-23)


### ⚠ BREAKING CHANGES

* **api:** 2 breaking changes to the SDK surface.
    - Schema `trigger_filters` shape changed.
    - Schema `trigger_filters_output` shape changed.

### Features

* **api:** update schema trigger_filters (+3 more changes) ([3bc10f9](https://github.com/tembo/sdk/commit/3bc10f9be9deddf0692351aa49fdc8c8d660fe5a))


### Chores

* **openapi:** refresh public API snapshot for v0.2.902 ([0150a46](https://github.com/tembo/sdk/commit/0150a46d9302cc1b010659c76ffd4417f6ef2c48))

## [0.27.0](https://github.com/tembo/sdk/compare/v0.26.0...v0.27.0) (2026-11-22)


### Features

* **api:** add query param teamId on skills.list (+13 more changes) ([becac40](https://github.com/tembo/sdk/commit/becac4039a05ab45f239cafb6a9ed494aa91af9c))


### Chores

* **openapi:** refresh snapshot for v0.2.900 and map agent, skill and model sharing and team insights ([43f8a5f](https://github.com/tembo/sdk/commit/43f8a5f4edf4d49bcdf47437d69af98ab7e832e1))

## [0.26.0](https://github.com/tembo/sdk/compare/v0.25.0...v0.26.0) (2026-11-20)


### ⚠ BREAKING CHANGES

* **api:** 2 breaking changes to the SDK surface.
    - Schema `trigger_filters` shape changed.
    - Schema `trigger_filters_output` shape changed.

### Features

* **api:** update schema trigger_filters (+8 more changes) ([9ab74c8](https://github.com/tembo/sdk/commit/9ab74c82344c572d1042ac2c0b97787551b60ec9))


### Chores

* **openapi:** refresh snapshot for v0.2.898 ([2f2e238](https://github.com/tembo/sdk/commit/2f2e238d1c85abad05aecb94dfeafe9b23b8d16c))

## [0.25.0](https://github.com/tembo/sdk/compare/v0.24.0...v0.25.0) (2026-11-18)


### ⚠ BREAKING CHANGES

* **api:** 46 breaking changes to the SDK surface.
    - Serialization or defaults of query param `enabled` on `repositories.list` changed.
    - Property `tip_tap_ordered_list_node.attrs` validation changed (`start.minimum` none → `-9007199254740991`, `start.maximum` none → `9007199254740991`).
    - Property `session_event_data.index` validation changed (`minimum` none → `-9007199254740991`, `maximum` none → `9007199254740991`).
    - Property `session_event_data.sequenceNumber` validation changed (`minimum` none → `-9007199254740991`, `maximum` none → `9007199254740991`).
    - Schema `atlassian_issue_added_to_board_filters` shape changed.
    - Schema `atlassian_issue_assigned_to_user_filters` shape changed.
    - Schema `atlassian_issue_comment_created_filters` shape changed.
    - Schema `atlassian_issue_created_filters` shape changed.
    - Schema `atlassian_issue_label_added_filters` shape changed.
    - Schema `atlassian_issue_status_changed_filters` shape changed.
    - Schema `atlassian_issue_updated_filters` shape changed.
    - Schema `bitbucket_pull_request_opened_filters` shape changed.
    - Schema `github_create_filters` shape changed.
    - Schema `github_issue_closed_filters` shape changed.
    - Schema `github_issue_comment_created_filters` shape changed.
    - Schema `github_issue_opened_filters` shape changed.
    - Schema `github_pull_request_closed_filters` shape changed.
    - Schema `github_pull_request_merged_filters` shape changed.
    - Schema `github_pull_request_opened_filters` shape changed.
    - Schema `github_pull_request_ready_for_review_filters` shape changed.
    - Schema `github_release_published_filters` shape changed.
    - Schema `github_pull_request_synchronize_filters` shape changed.
    - Schema `github_tembo_pull_request_opened_filters` shape changed.
    - Schema `github_workflow_run_failed_filters` shape changed.
    - Schema `github_workflow_run_completed_filters` shape changed.
    - Schema `gitlab_bot_merge_request_comment_filters` shape changed.
    - Schema `gitlab_issue_closed_filters` shape changed.
    - Schema `gitlab_issue_opened_filters` shape changed.
    - Schema `gitlab_issue_label_added_filters` shape changed.
    - Schema `gitlab_issue_updated_filters` shape changed.
    - Schema `gitlab_merge_request_closed_filters` shape changed.
    - Schema `gitlab_merge_request_merged_filters` shape changed.
    - Schema `gitlab_merge_request_opened_filters` shape changed.
    - Schema `gitlab_merge_request_updated_filters` shape changed.
    - Schema `gitlab_merge_request_ready_for_review_filters` shape changed.
    - Schema `gitlab_pipeline_failed_filters` shape changed.
    - Schema `gitlab_ref_created_filters` shape changed.
    - Schema `linear_issue_create_filters` shape changed.
    - Schema `linear_issue_label_added_filters` shape changed.
    - Schema `linear_issue_status_changed_filters` shape changed.
    - Schema `linear_issue_updated_filters` shape changed.
    - Schema `sentry_issue_created_filters` shape changed.
    - Schema `slack_message_reaction_added_filters` shape changed.
    - Schema `slack_message_sent_in_channel_filters` shape changed.
    - Schema `empty_trigger_filters` shape changed.
    - Schema `trigger_filters` shape changed.

### Features

* **api:** update SDK surface (68 changes) ([bec8d7d](https://github.com/tembo/sdk/commit/bec8d7d175e02c3378a31861fcc73a1252260359))


### Chores

* **api:** update generated SDK content ([a622805](https://github.com/tembo/sdk/commit/a62280550625613de647a7502a6788d530882e85))
* **openapi:** refresh snapshot for v0.2.896 and map teams and session sharing ([098fab4](https://github.com/tembo/sdk/commit/098fab4ef596a98c54359b678cf8407e735cd3f3))
* **openapi:** refresh snapshot for v0.2.897 ([b42b08e](https://github.com/tembo/sdk/commit/b42b08efcc4baf495782b59c090a000c84e9250a))

## [0.24.0](https://github.com/tembo/sdk/compare/v0.23.0...v0.24.0) (2026-11-16)


### ⚠ BREAKING CHANGES

* **api:** Schema `trigger_filters` shape changed.

### Features

* **api:** update schema trigger_filters (+8 more changes) ([4f74df4](https://github.com/tembo/sdk/commit/4f74df430dbe27ab00bf77a2fd6f2cedb1a1d068))


### Bug Fixes

* **sdk:** record wasm optional deps in lockfile for npm 11.19 ([d1447e8](https://github.com/tembo/sdk/commit/d1447e806939f37cd7e8c511e955903b172bbeff))
* **sdk:** restore customized package.json after Scalar regeneration ([0e1a42b](https://github.com/tembo/sdk/commit/0e1a42b5ba4ba2933b42936c7c57835acf05b381))
* **sdk:** restore customized package.json after Scalar regeneration ([1248a5b](https://github.com/tembo/sdk/commit/1248a5b12ba344ab6124a3c36300c7c16c0be1f5))


### Chores

* **api:** update generated SDK content ([303a5a7](https://github.com/tembo/sdk/commit/303a5a70c1b61ce6ed8facc17011bbb7fd1f091a))
* **openapi:** refresh snapshot for v0.2.894 and map audit logs ([07c0dcd](https://github.com/tembo/sdk/commit/07c0dcdf1fd2202d649c23f4a267d40071f3a94c))
* **openapi:** refresh snapshot for v0.2.894 and map audit logs ([a3f293c](https://github.com/tembo/sdk/commit/a3f293c01be6809ac31819ade49be817604d2a54))

## [0.23.0](https://github.com/tembo/sdk/compare/v0.22.1...v0.23.0) (2026-11-11)


### ⚠ BREAKING CHANGES

* **api:** 3 breaking changes to the SDK surface.
    - Added required body field `roleId` to `organizations.members.create`.
    - Removed body field `role` from `organizations.members.create`.
    - Removed body field `role` from `organizations.members.update`.

### Features

* **api:** add operation organizations.roles.list (+10 more changes) ([ac235a7](https://github.com/tembo/sdk/commit/ac235a7fabaf71e96924ac6f763ad15a5d0183dd))
* **api:** update SDK surface (6 changes) ([5bbc1b8](https://github.com/tembo/sdk/commit/5bbc1b8dfc3a83740bf45397ada3c2506437aa59))


### Chores

* **openapi:** refresh snapshot for v0.2.891 and map new endpoints ([bd81b15](https://github.com/tembo/sdk/commit/bd81b15df0e425bf916973f2d71cf8861d1c8cc8))
* **openapi:** refresh snapshot for v0.2.891 and map new endpoints ([639fd0f](https://github.com/tembo/sdk/commit/639fd0fbda09382b9f5aff23b2bf5e0d98b6587d))

## [0.22.1](https://github.com/tembo/sdk/compare/v0.22.0...v0.22.1) (2026-11-09)


### Chores

* **api:** update generated SDK content ([c44e464](https://github.com/tembo/sdk/commit/c44e464ccbac28057726cd5c9c3ebc692dadd906))
* **openapi:** refresh public API snapshot for v0.2.890 ([5b6a67b](https://github.com/tembo/sdk/commit/5b6a67b874b11840cfec04073e8c2594fd6e2221))
* **openapi:** refresh snapshot for v0.2.890, restore tsconfig ([504cdb8](https://github.com/tembo/sdk/commit/504cdb81fff256c850d8747a6d464ac508fb7058))

## [0.22.0](https://github.com/tembo/sdk/compare/v0.21.0...v0.22.0) (2026-11-06)


### ⚠ BREAKING CHANGES

* **api:** Removed optional property `session_event_data.isProgressUpdate`.

### Features

* **api:** update SDK surface (2 changes) ([87b63ba](https://github.com/tembo/sdk/commit/87b63ba2ae01f13191c506158a51ad1aad6243c5))


### Chores

* **openapi:** refresh public API snapshot for v0.2.889 ([9c42525](https://github.com/tembo/sdk/commit/9c42525e23a29292f9b97f652aaad19240314b6b))
* **openapi:** refresh public API snapshot for v0.2.889 ([45ae10b](https://github.com/tembo/sdk/commit/45ae10bd49951feb95036a1b717fa8491e7b3531))

## [0.21.0](https://github.com/tembo/sdk/compare/v0.20.0...v0.21.0) (2026-11-06)


### ⚠ BREAKING CHANGES

* **api:** Schema `trigger_filters` shape changed.

### Features

* **api:** add operation sessions.import ([6e0bde5](https://github.com/tembo/sdk/commit/6e0bde56fffd64ed3c1895bd74b0365a263f945c))
* **api:** update schema trigger_filters (+6 more changes) ([4dcf5c4](https://github.com/tembo/sdk/commit/4dcf5c4fbe526a4498ec1bef93a1b7f8e47b5ad3))


### Chores

* **openapi:** refresh public API snapshot for v0.2.888 and map sessions.import ([d174b80](https://github.com/tembo/sdk/commit/d174b806293e881b92d5f24c3c8a037a0f494888))
* **openapi:** refresh public API snapshot for v0.2.888 and map sessions.import ([6f62a2d](https://github.com/tembo/sdk/commit/6f62a2da1a7ddada6d6669db8765912067bae140))

## [0.20.0](https://github.com/tembo/sdk/compare/v0.19.0...v0.20.0) (2026-11-05)


### Features

* **api:** update SDK surface (2 changes) ([3d431ec](https://github.com/tembo/sdk/commit/3d431ec0460394926f5ddc1c527214c496d512fe))


### Chores

* **openapi:** refresh public API snapshot for v0.2.887 ([1c16875](https://github.com/tembo/sdk/commit/1c168752be7adc169217f2d735b972b564d90ba5))
* **openapi:** refresh public API snapshot for v0.2.887 ([4321b91](https://github.com/tembo/sdk/commit/4321b91cebd56ce332f7957ed4dfb53039a69d9f))

## [0.19.0](https://github.com/tembo/sdk/compare/v0.18.0...v0.19.0) (2026-11-03)


### Features

* **api:** add 403 error response on agents.runs.create (+1 more change) ([851a18b](https://github.com/tembo/sdk/commit/851a18b27f804da5f0af6dee0b95f64ccf03fb31))


### Chores

* **openapi:** refresh public API snapshot for v0.2.885 ([31e25e8](https://github.com/tembo/sdk/commit/31e25e8e7bc3b2483c2b1fa3f645d0cb9bff947b))
* **openapi:** refresh public API snapshot for v0.2.885 ([83c999b](https://github.com/tembo/sdk/commit/83c999bc3ad29e57eba43119faadef78e3401b1e))

## [0.18.0](https://github.com/tembo/sdk/compare/v0.17.1...v0.18.0) (2026-10-29)


### Features

* **api:** add query param parentSessionId on sessions.list ([dd879f4](https://github.com/tembo/sdk/commit/dd879f462cfd8254cdca9c37680b3997318c2b00))


### Chores

* **openapi:** refresh public API snapshot for v0.2.883 ([90a496e](https://github.com/tembo/sdk/commit/90a496e5cf15196ef82dae9fb47d7e43cf115019))
* **openapi:** refresh public API snapshot for v0.2.883 ([901a707](https://github.com/tembo/sdk/commit/901a70722a36552c061a59572ab83074a4a62d01))

## [0.17.1](https://github.com/tembo/sdk/compare/v0.17.0...v0.17.1) (2026-10-29)


### Chores

* **api:** update generated SDK content ([488b8d5](https://github.com/tembo/sdk/commit/488b8d55c789425a5e9c15642879ca75b8e183f4))
* **openapi:** refresh public API snapshot for v0.2.882 ([0408a9d](https://github.com/tembo/sdk/commit/0408a9dfa18d3c725724a94dc8cf2c6def2218ef))
* **openapi:** refresh public API snapshot for v0.2.882 ([c893d5b](https://github.com/tembo/sdk/commit/c893d5bbb236a08a81bdebe8f9eff7c148b4ad19))

## [0.17.0](https://github.com/tembo/sdk/compare/v0.16.0...v0.17.0) (2026-10-28)


### ⚠ BREAKING CHANGES

* **api:** 3 breaking changes to the SDK surface.
    - Removed operation `organizations.subscriptions.reset` (`POST /v1/organizations/{organizationId}/subscriptions/reset`).
    - Removed operation `users.delete` (`DELETE /v1/users/{userId}`).
    - Removed operation `users.subscriptions.reset` (`POST /v1/users/{userId}/subscriptions/reset`).

### Features

* **api:** update SDK surface (10 changes) ([4f0d563](https://github.com/tembo/sdk/commit/4f0d563db5e10416b4ea10ea451bccb2499d841e))
* **api:** update SDK surface (3 changes) ([e23c1cb](https://github.com/tembo/sdk/commit/e23c1cbe8409891d5eaadc947d784d3d6e6be121))
* **config:** map user environment variables, drop removed endpoints ([ade0060](https://github.com/tembo/sdk/commit/ade006005d6eb03710232047b8adb9dc3ccd3c87))
* **config:** map user environment variables, drop removed endpoints ([e8e03b7](https://github.com/tembo/sdk/commit/e8e03b724920f35733a3989faafa6aa1059b39d8))

## [0.16.0](https://github.com/tembo/sdk/compare/v0.15.0...v0.16.0) (2026-10-23)


### ⚠ BREAKING CHANGES

* **api:** Schema `agent_options_input` shape changed.

### Features

* **api:** update schema agent_options_input (+7 more changes) ([20a380a](https://github.com/tembo/sdk/commit/20a380ac0a90512197c2dd8e2fcec41dd9ef5bcd))


### Chores

* **openapi:** refresh public API snapshot for v0.2.879 ([fcede40](https://github.com/tembo/sdk/commit/fcede406fc6fd399ae0002b8dddc33eb7dd4fa21))
* **openapi:** refresh public API snapshot for v0.2.879 ([32b9aa2](https://github.com/tembo/sdk/commit/32b9aa249a29eabb3ab3fb00281ea95d158ba140))
* release 0.16.0 ([106c8ee](https://github.com/tembo/sdk/commit/106c8ee4e86a590f9e0bdbb58ccde9b8679fb861))

## [0.15.0](https://github.com/tembo/sdk/compare/v0.14.0...v0.15.0) (2026-10-21)


### Features

* **api:** add operation sessions.inputs.list (+3 more changes) ([0f38799](https://github.com/tembo/sdk/commit/0f3879971096d870fb3af4e426d9a1af8c7be7a1))
* **api:** update SDK surface (2 changes) ([963e1bc](https://github.com/tembo/sdk/commit/963e1bc79754682aa926788531398884c9df3559))
* **config:** map session inputs, queue, and commands endpoints ([2106745](https://github.com/tembo/sdk/commit/21067453e0ecf53986aa16759a065dd68335e1ba))
* **config:** map session inputs, queue, and commands endpoints ([ed8f771](https://github.com/tembo/sdk/commit/ed8f7716646e553fab3ee7b05ebece5a69a210a7))

## [0.14.0](https://github.com/tembo/sdk/compare/v0.13.0...v0.14.0) (2026-10-19)


### Features

* **api:** update SDK surface (3 changes) ([a56d1a3](https://github.com/tembo/sdk/commit/a56d1a338417ff4885e013a73b0189bffc98a1c0))


### Chores

* **api:** sync production OpenAPI snapshot for v0.2.871 ([df89015](https://github.com/tembo/sdk/commit/df89015bc35bca7bcc3de49a298ea4bb397919c4))
* **api:** sync production OpenAPI snapshot for v0.2.871 ([0b23c85](https://github.com/tembo/sdk/commit/0b23c85cdddc05d8c584629f358075f1215c117a))

## [0.13.0](https://github.com/tembo/sdk/compare/v0.12.0...v0.13.0) (2026-10-16)


### Features

* **api:** add body field expiresAt on apiKeys.create (+7 more changes) ([36c5fb3](https://github.com/tembo/sdk/commit/36c5fb3fc6c8419d88c1af3d36f74619b69da860))


### Chores

* **api:** sync production OpenAPI snapshot for v0.2.870 ([a0ae1cd](https://github.com/tembo/sdk/commit/a0ae1cd39e65f2ec9e69d8437f342fa2771c82e3))
* **api:** sync production OpenAPI snapshot for v0.2.870 ([13d8c5b](https://github.com/tembo/sdk/commit/13d8c5b5e973a394e8755a6fa6ca0fd054a04a0b))

## [0.12.0](https://github.com/tembo/sdk/compare/v0.11.0...v0.12.0) (2026-10-15)


### ⚠ BREAKING CHANGES

* **api:** Renamed SDK from `TemboPublicApi` to `TemboSdk`.

### Features

* **api:** add operation projects.duplicate (+4 more changes) ([bb6b76c](https://github.com/tembo/sdk/commit/bb6b76c1f4db1844bed987c7ff59aee2483c7ba4))
* **api:** add query param range on insights.retrieve (+2 more changes) ([f8b6c92](https://github.com/tembo/sdk/commit/f8b6c9277244ecb20e796b11d46ac39865ff407c))
* **api:** update SDK name ([74f2cbb](https://github.com/tembo/sdk/commit/74f2cbb625349c5ccd8d7b6d8788bb8b767c432d))
* **config:** map pins and project duplicate endpoints ([25e01c8](https://github.com/tembo/sdk/commit/25e01c8a321dfc538b0242aee00bf73233c4ce64))
* **config:** map pins and project duplicate endpoints ([ea6cea1](https://github.com/tembo/sdk/commit/ea6cea121771ac67563832c666a8199ee8dba1b8))


### Chores

* **api:** sync production OpenAPI snapshot ([6605558](https://github.com/tembo/sdk/commit/66055582120708d097dc3b429f857852fa1125e7))

## [0.11.0](https://github.com/tembo/sdk/compare/v0.10.0...v0.11.0) (2026-10-14)


### ⚠ BREAKING CHANGES

* **api:** 17 breaking changes to the SDK surface.
    - Removed operation `organizations.subscriptions.chatgpt.retrieve` (`GET /v1/organizations/{organizationId}/subscriptions/chatgpt`).
    - Removed operation `organizations.subscriptions.chatgpt.retrieveUsage` (`GET /v1/organizations/{organizationId}/subscriptions/chatgpt/usage`).
    - Removed operation `organizations.subscriptions.chatgpt.resetUsage` (`POST /v1/organizations/{organizationId}/subscriptions/chatgpt/usage/reset`).
    - Removed operation `organizations.subscriptions.claude.retrieve` (`GET /v1/organizations/{organizationId}/subscriptions/claude`).
    - Removed operation `organizations.subscriptions.claude.retrieveUsage` (`GET /v1/organizations/{organizationId}/subscriptions/claude/usage`).
    - Removed operation `organizations.subscriptions.supergrok.retrieve` (`GET /v1/organizations/{organizationId}/subscriptions/supergrok`).
    - Removed operation `messages.live.authorize` (`POST /v1/messages/live`).
    - Removed operation `messages.live.connect` (`GET /v1/messages/live`).
    - Removed operation `users.subscriptions.chatgpt.retrieve` (`GET /v1/users/{userId}/subscriptions/chatgpt`).
    - Removed operation `users.subscriptions.chatgpt.retrieveUsage` (`GET /v1/users/{userId}/subscriptions/chatgpt/usage`).
    - Removed operation `users.subscriptions.chatgpt.resetUsage` (`POST /v1/users/{userId}/subscriptions/chatgpt/usage/reset`).
    - Removed operation `users.subscriptions.claude.retrieve` (`GET /v1/users/{userId}/subscriptions/claude`).
    - Removed operation `users.subscriptions.claude.retrieveUsage` (`GET /v1/users/{userId}/subscriptions/claude/usage`).
    - Removed operation `users.subscriptions.supergrok.retrieve` (`GET /v1/users/{userId}/subscriptions/supergrok`).
    - Removed operation `sessions.live.authorize` (`POST /v1/sessions/live`).
    - Removed operation `sessions.live.connect` (`GET /v1/sessions/live`).
    - Schema `trigger_filters` shape changed.
* **api:** Schema `trigger_filters` shape changed.

### Features

* **api:** add operation messages.live.authorize (+16 more changes) ([5a54c00](https://github.com/tembo/sdk/commit/5a54c0085f4e0350ce623af52ddc47b9cdf9da80))
* **api:** add operation users.profilePicture.retrieve (+5 more changes) ([ca6fe07](https://github.com/tembo/sdk/commit/ca6fe07b06f404b01c9097805e8ab515a4a2e4fe))
* **api:** update schema trigger_filters (+2 more changes) ([6a65989](https://github.com/tembo/sdk/commit/6a659899232279395fe2f17e04ad8e0b7917ccea))
* **api:** update SDK surface (2 changes) ([89d2e6b](https://github.com/tembo/sdk/commit/89d2e6b3dd94448d5ad7eb8c4be91984a044480f))
* **api:** update SDK surface (46 changes) ([a17648c](https://github.com/tembo/sdk/commit/a17648c3459e09e32059da6e4d971795b2f5bd0a))
* **sdk:** subscribe to public sessions.events live output ([05412e0](https://github.com/tembo/sdk/commit/05412e0c87415991396ec4328f753353e6c58c2a))
* **sdk:** subscribe to public sessions.events live output ([77b15b0](https://github.com/tembo/sdk/commit/77b15b0b4f5fdc00c361c43a0fad01baeebc847a))


### Bug Fixes

* **sdk:** bound live ticket requests by the subscription timeout ([c4fed49](https://github.com/tembo/sdk/commit/c4fed49ec34fed319fafff42d613b59c630d446b))
* **sdk:** carry browser mappings into the CommonJS manifest ([17061e2](https://github.com/tembo/sdk/commit/17061e2abbc17f672d016b5714d4f031ef585999))
* **sdk:** deliver each /v1/live event frame once ([973b9af](https://github.com/tembo/sdk/commit/973b9af1afe20a5854580e45c719f9c92921d081))
* **sdk:** generate live message connect as a WebSocket ([7e6a873](https://github.com/tembo/sdk/commit/7e6a873324aa2d960169bf85b550f91db25934d7))
* **sdk:** lock generated WebSocket dependencies ([d913bd3](https://github.com/tembo/sdk/commit/d913bd319960b235c54070d6018315d87ae08bf2))
* **sdk:** lock generated WebSocket dependencies ([742de4f](https://github.com/tembo/sdk/commit/742de4fbaa8c210b3c0f3cf0b7895977ba790a89))
* **sdk:** map consolidated subscription and credential APIs ([891c01b](https://github.com/tembo/sdk/commit/891c01b1ea2151ec7a37b23263e32986a5166547))
* **sdk:** map integration management and live message APIs ([0cafddf](https://github.com/tembo/sdk/commit/0cafddf3ba8585910fd2fd3c57db9ad741de0b9c))
* **sdk:** map integration management and live message APIs ([a61d176](https://github.com/tembo/sdk/commit/a61d1766654f4ad6af9d2894629d12d5d39dbc2c))
* **sdk:** map live session and profile picture APIs ([884e0a9](https://github.com/tembo/sdk/commit/884e0a971f5447b48217c7b4945020dc5f035c21))
* **sdk:** map live session and profile picture APIs ([c73b508](https://github.com/tembo/sdk/commit/c73b5089380983fd5ad40bc65caf15654122dd12))
* **sdk:** map public live resource and integration trigger routes ([95b0423](https://github.com/tembo/sdk/commit/95b04231da44c7a043a9fcaf900f79a651a3a569))
* **sdk:** map session live WebSocket adapter for browsers ([f491985](https://github.com/tembo/sdk/commit/f491985b73de0b74a6292c8e873c023c131b65b6))
* **sdk:** map session live WebSocket adapter for browsers ([eea9856](https://github.com/tembo/sdk/commit/eea9856a302d0b434ac968e7d9bfea913ab8e83b))
* **sdk:** re-authorize live message reconnects with fresh tickets ([2af69ab](https://github.com/tembo/sdk/commit/2af69ab5eb00e0337a898114072a6ecc117e713c))
* **sdk:** re-authorize live message reconnects with fresh tickets ([8cf16d9](https://github.com/tembo/sdk/commit/8cf16d931c423ba745bba34baf3e7fab817343c2))
* **sdk:** remove internal-only messages and sessions live clients ([9956f0e](https://github.com/tembo/sdk/commit/9956f0ed84649b77659f595277a81cf5b68c9f38))
* **sdk:** ship WebSocket types and browser adapter mapping ([28a2098](https://github.com/tembo/sdk/commit/28a20989986585989dd537ce5bb334ec469cbbb7))
* **sdk:** ship WebSocket types and browser adapter mapping ([3699cc2](https://github.com/tembo/sdk/commit/3699cc2c800225b097c6ca764bff7e79c73a40c9))
* **sdk:** stop live subscriptions promptly on abort ([227f745](https://github.com/tembo/sdk/commit/227f74568a2fad326c25772bc8523ff444aad7ac))


### Chores

* **api:** sync production OpenAPI snapshot ([ef59e1a](https://github.com/tembo/sdk/commit/ef59e1a92253c50a8ccff20e690c6985f5a6e0ac))
* **api:** sync production OpenAPI snapshot ([6968f02](https://github.com/tembo/sdk/commit/6968f02f38a256c087a9e38d6001b5d9e97db1d9))
* **api:** sync production OpenAPI snapshot ([f4a18a6](https://github.com/tembo/sdk/commit/f4a18a68aee228c6279fdb81e37f97daed06316a))
* **ci:** remove automated API release updates ([dcb96db](https://github.com/tembo/sdk/commit/dcb96db4005c74bfd14ec42d779a94fc385cbb78))
* **ci:** remove automated API release updates ([91b431a](https://github.com/tembo/sdk/commit/91b431a8c54d64de62a8ab8aa7e22367c1707828))


### Documentation

* commit schema snapshot after Scalar generation ([ea4b7b8](https://github.com/tembo/sdk/commit/ea4b7b8512b3fc151146b53adbeea67529286928))
* describe manual schema updates ([17a94d2](https://github.com/tembo/sdk/commit/17a94d21dc2c8e02bacee701fd77cfd63448fdae))
* **sdk:** document live message subscriptions ([b86cc0a](https://github.com/tembo/sdk/commit/b86cc0a2c013d61a527a14d39eb7a597bd664321))

## [0.10.0](https://github.com/tembo/sdk/compare/v0.9.0...v0.10.0) (2026-10-08)


### Features

* **api:** add operation skills.marketplace.list (+4 more changes) ([eb76b04](https://github.com/tembo/sdk/commit/eb76b048989cf1edd63038d4c2d5b3ad5ecb3ed1))


### Bug Fixes

* **sdk:** map agent revisions and skills marketplace ([b1af8f2](https://github.com/tembo/sdk/commit/b1af8f27953378aee1998661e331e5c453ee54a0))
* **sdk:** map agent revisions and skills marketplace ([964b3f5](https://github.com/tembo/sdk/commit/964b3f52d28c6d3f07611e3b2536c4145f026a0c))


### Chores

* **api:** sync production OpenAPI snapshot ([37ba64b](https://github.com/tembo/sdk/commit/37ba64bdd59cdf8618d9705d34aea07b97084c1c))
* **api:** update generated SDK content ([54f31b0](https://github.com/tembo/sdk/commit/54f31b00b5e80892c9414d1f8e1a8da68e0a403c))

## [0.9.0](https://github.com/tembo/sdk/compare/v0.8.0...v0.9.0) (2026-10-06)


### ⚠ BREAKING CHANGES

* **api:** 24 breaking changes to the SDK surface.
    - Serialization or defaults of query param `limit` on `apiKeys.list` changed.
    - Serialization or defaults of query param `limit` on `skills.list` changed.
    - Serialization or defaults of query param `limit` on `insights.listMembers` changed.
    - Serialization or defaults of query param `limit` on `insights.listRepositories` changed.
    - Removed body field `repositoryDetectionHint` from `organizations.settings.update`.
    - Serialization or defaults of query param `limit` on `mcpConnections.list` changed.
    - Serialization or defaults of query param `limit` on `artifacts.list` changed.
    - Serialization or defaults of query param `limit` on `messages.list` changed.
    - Serialization or defaults of query param `limit` on `models.list` changed.
    - Serialization or defaults of query param `limit` on `runtimes.list` changed.
    - Serialization or defaults of query param `limit` on `users.connectedAccounts.list` changed.
    - Removed body field `autoDetectRepositories` from `sessions.create`.
    - Serialization or defaults of query param `limit` on `pullRequests.list` changed.
    - Serialization or defaults of query param `limit` on `agents.list` changed.
    - Removed body field `autoDetectRepositories` from `agents.create`.
    - Removed body field `autoDetectRepositories` from `agents.update`.
    - Serialization or defaults of query param `limit` on `agents.templates.list` changed.
    - Serialization or defaults of query param `limit` on `agents.schedules.list` changed.
    - Serialization or defaults of query param `limit` on `agents.triggers.list` changed.
    - Serialization or defaults of query param `limit` on `agents.runs.list` changed.
    - Serialization or defaults of query param `limit` on `integrations.list` changed.
    - Serialization or defaults of query param `includeTotal` on `integrations.list` changed.
    - Serialization or defaults of query param `limit` on `billing.listUsage` changed.
    - Schema `trigger_filters` shape changed.

### Features

* **api:** update query param limit on apiKeys.list (+26 more changes) ([6c308dd](https://github.com/tembo/sdk/commit/6c308dd35e3f6e4f0c3adf52f3dc2527a2b31f6c))
* **api:** update SDK surface (12 changes) ([730f0fe](https://github.com/tembo/sdk/commit/730f0fe97d089799c9f65cc5569dd8ccd4db0eac))


### Bug Fixes

* **sdk:** apply reviewed mappings during manual recovery ([4ffa383](https://github.com/tembo/sdk/commit/4ffa3837c1400550f75cc8772b88dbbeb41f9040))
* **sdk:** keep schema generation fixtures in sync ([ba61596](https://github.com/tembo/sdk/commit/ba61596c2bb787e3e8c31714e160263d75b7c520))
* **sdk:** map subscription APIs ([618cdb8](https://github.com/tembo/sdk/commit/618cdb8ac71b533526003750026e5c51b8d0355f))
* **sdk:** map user and organization subscription APIs ([8b0397b](https://github.com/tembo/sdk/commit/8b0397b0a26bf227c94dc4fac33db33b4fd3fb69))


### Chores

* **api:** sync production OpenAPI snapshot ([d330748](https://github.com/tembo/sdk/commit/d330748179d59498b53413f9f31b0fa37c764636))

## [0.8.0](https://github.com/tembo/sdk/compare/v0.7.0...v0.8.0) (2026-10-05)


### Features

* **api:** update SDK surface (2 changes) ([5bf614f](https://github.com/tembo/sdk/commit/5bf614f24a7383c194a6f3a43e1aebd1a903a503))


### Chores

* **api:** sync production OpenAPI snapshot ([506801c](https://github.com/tembo/sdk/commit/506801ccdb7da81c84732752257917533ee9241c))

## [0.7.0](https://github.com/tembo/sdk/compare/v0.6.0...v0.7.0) (2026-10-02)


### ⚠ BREAKING CHANGES

* **api:** 2 breaking changes to the SDK surface.
    - Schema `agent_options_input` shape changed.
    - Property `agent_options.speed` type changed from `enum(normal | fast)` to `enum(normal | fast | ultrafast)`.

### Features

* **api:** add operation runtimes.list ([d773116](https://github.com/tembo/sdk/commit/d77311632e2dd8ed18492434a31bea49b090091b))
* **api:** update schema agent_options_input (+5 more changes) ([9d60a0a](https://github.com/tembo/sdk/commit/9d60a0a50bdb53508b4c4eacfa54a7c84636cff3))


### Bug Fixes

* **ci:** avoid duplicate SDK branch checks ([0163580](https://github.com/tembo/sdk/commit/01635806c23ead586be651137320b3d9be6fa975))
* **ci:** validate pending SDK mappings safely ([7e6a69d](https://github.com/tembo/sdk/commit/7e6a69dd6974207032b82167a6151aa24bf1a203))
* **sdk:** map runtimes API resource ([6f452f7](https://github.com/tembo/sdk/commit/6f452f7330e18aecb093b3655a4077da84d998bc))
* **sdk:** map runtimes API resource ([d22a415](https://github.com/tembo/sdk/commit/d22a415723d5f89d024bbf3d836d7958bf5d08b2))


### Chores

* **api:** sync production OpenAPI snapshot ([a355bb5](https://github.com/tembo/sdk/commit/a355bb549502fdf1db555778caa41f7d023baf97))

## [0.6.0](https://github.com/tembo/sdk/compare/v0.5.0...v0.6.0) (2026-10-01)


### ⚠ BREAKING CHANGES

* **api:** 3 breaking changes to the SDK surface.
    - Removed body field `onboarding` from `organizations.update`.
    - Removed body field `onboardingCompleted` from `organizations.update`.
    - Removed operation `users.update` (`PATCH /v1/users/{userId}`).

### Features

* **api:** add operation users.me (+3 more changes) ([5eae66e](https://github.com/tembo/sdk/commit/5eae66e7a814b57173e35a7f558fcf444b9bac5b))
* **api:** update SDK surface (4 changes) ([ff861e1](https://github.com/tembo/sdk/commit/ff861e1a7c8b729fe05588793e76d77b5bd3c9e1))
* **sdk:** automate OpenAPI resource mapping updates ([89dde7b](https://github.com/tembo/sdk/commit/89dde7b39a4b7c46ffa71850c2cd550b03b20bca))


### Bug Fixes

* **sdk:** align public user and session resource mappings ([861e406](https://github.com/tembo/sdk/commit/861e40682b60776764f423ea3e1f473206abeafb))
* **sdk:** guard resource names and support named model refs ([68f1ce3](https://github.com/tembo/sdk/commit/68f1ce36ccba715cfb37e49e3b2538356c47c79f))
* **sdk:** keep OpenAPI synchronization self-contained ([647df69](https://github.com/tembo/sdk/commit/647df69463b4b4e53f2a2cd53bb0c4a5fd8fad0d))


### Reverts

* **sdk:** remove automatic OpenAPI mapping sync ([e4da8f2](https://github.com/tembo/sdk/commit/e4da8f26232ccab45e64fde351e2fbd2f055be97))


### Chores

* **api:** sync production OpenAPI snapshot ([b7f1db7](https://github.com/tembo/sdk/commit/b7f1db73e1f2299d4001cbb67e85cfff665120e8))

## [0.5.0](https://github.com/tembo/sdk/compare/v0.4.3...v0.5.0) (2026-09-28)


### ⚠ BREAKING CHANGES

* **api:** 4 breaking changes to the SDK surface.
    - Removed body field `freePrPeriod` from `organizations.settings.update`.
    - Removed operation `sessions.files.list` (`GET /v1/sessions/{sessionId}/files`).
    - Removed operation `sessions.files.retrieve` (`GET /v1/sessions/{sessionId}/files/{fileId}`).
    - Schema `trigger_filters` shape changed.

### Features

* **api:** update SDK surface (8 changes) ([b37d083](https://github.com/tembo/sdk/commit/b37d083104238cd69795630a1ef5754ed6e623d8))


### Bug Fixes

* **sdk:** remove stale session file mappings ([a3e6ba4](https://github.com/tembo/sdk/commit/a3e6ba4aaaeb72125aaac1139220812d31f025b1))


### Chores

* **api:** sync production OpenAPI snapshot ([8232eff](https://github.com/tembo/sdk/commit/8232effea817a574319a9aaf3b706361b2066ec1))

## [0.4.3](https://github.com/tembo/sdk/compare/v0.4.2...v0.4.3) (2026-09-20)


### Chores

* **api:** sync production OpenAPI snapshot ([2035971](https://github.com/tembo/sdk/commit/2035971dad00043c607d2091ef4f85ea0555146f))
* **api:** update generated SDK content ([226b0a1](https://github.com/tembo/sdk/commit/226b0a1cab92f09d9419da318bccf94e770051b4))

## [0.4.2](https://github.com/tembo/sdk/compare/v0.4.1...v0.4.2) (2026-09-16)


### Chores

* **api:** regenerate SDK ([55a51f4](https://github.com/tembo/sdk/commit/55a51f48224c466de10bd235a64bcd41db03e21e))
* **api:** sync production OpenAPI snapshot ([cfd1e6e](https://github.com/tembo/sdk/commit/cfd1e6ed23bfc7c86a0d32b05b9b653783ca1527))

## [0.4.1](https://github.com/tembo/sdk/compare/v0.4.0...v0.4.1) (2026-09-15)


### Bug Fixes

* **ci:** notify docs with the exact released SDK version ([6b852c3](https://github.com/tembo/sdk/commit/6b852c339615f48ad2fcd4bf68a6cbad8b7de59b))
* **ci:** notify docs with the exact released SDK version ([edcd2e8](https://github.com/tembo/sdk/commit/edcd2e8b41659e15b9ad7c30ff3c52ce699d00d2))

## [0.4.0](https://github.com/tembo/sdk/compare/v0.3.1...v0.4.0) (2026-09-15)


### ⚠ BREAKING CHANGES

* **api:** Schema `trigger_filters` shape changed.

### Features

* **api:** update schema trigger_filters (+3 more changes) ([45adef7](https://github.com/tembo/sdk/commit/45adef7cddb05f36177e4968a8b0b74fe2f489f7))


### Chores

* **api:** sync production OpenAPI snapshot ([bf8cdbb](https://github.com/tembo/sdk/commit/bf8cdbb815afe64ff53607d5d804bdcf700eb85b))
* **api:** sync production OpenAPI snapshot ([6701a02](https://github.com/tembo/sdk/commit/6701a0272a892dfa676363e0615beb40eaa680ff))
* release 0.3.2 ([a35ba72](https://github.com/tembo/sdk/commit/a35ba7287b532854184ba60b64f6d53b59945dbc))
* release 0.4.0 ([e8f4490](https://github.com/tembo/sdk/commit/e8f44900a4b86e54fba06f6a2f515774c1be9782))

## [0.3.1](https://github.com/tembo/sdk/compare/v0.3.0...v0.3.1) (2026-09-14)


### Bug Fixes

* **ci:** update docs when SDK publication succeeds ([f611707](https://github.com/tembo/sdk/commit/f611707f8e837b710f57dc3344638f3876064ad4))


### Documentation

* remove credential setup from contributor guide ([2577b63](https://github.com/tembo/sdk/commit/2577b63355613d8cb41d284b7fb52312a1c19f6e))
* trim SDK automation setup notes ([33a8896](https://github.com/tembo/sdk/commit/33a889685d25ff3d25770dc8c1a99789819ea579))

## [0.3.0](https://github.com/tembo/sdk/compare/v0.2.3...v0.3.0) (2026-09-14)


### ⚠ BREAKING CHANGES

* **api:** Removed environment `development`.

### Features

* **api:** initial SDK generation ([f284491](https://github.com/tembo/sdk/commit/f284491b14fefc28b7457c9152109381edb7b3db))
* **api:** remove environment development (+1 more change) ([504cabb](https://github.com/tembo/sdk/commit/504cabb11ea2cbb7bc23832b8958d437cd9e6ef1))
* **sdk:** enable Scalar npm trusted publishing ([1dd2b96](https://github.com/tembo/sdk/commit/1dd2b9678449a906f0842887dda5ed4243508e07))
* **sdk:** prepare Scalar TypeScript migration ([271db4c](https://github.com/tembo/sdk/commit/271db4cbb71c2892da85b0b8a7027502e4cfe5b3))


### Bug Fixes

* **sdk:** generate and validate against production API ([b36c41f](https://github.com/tembo/sdk/commit/b36c41f5c0787e4da2a34202e5c8d763af7396a8))
* **sdk:** preserve recursive rich-content types in Scalar output ([f879990](https://github.com/tembo/sdk/commit/f879990172a1ffa3b2b60997d515ca377a79bbe5))
* **sdk:** use production in example environment ([f6f968f](https://github.com/tembo/sdk/commit/f6f968f87a260da1d68beccd8b56a1ae9dc56aed))


### Chores

* **api:** update generated SDK content ([6cd2d80](https://github.com/tembo/sdk/commit/6cd2d800d0a502409f5ff89925db76cb86bd8532))
* **api:** update generated SDK content ([0858bf8](https://github.com/tembo/sdk/commit/0858bf89eebb8e2bdf9ec308c21df54683f7ca0e))


### Documentation

* **sdk:** clarify release guidance and preserve license notices ([7a255ec](https://github.com/tembo/sdk/commit/7a255ec47cc850487caa4b05ccfbfabd9ff96b7c))
* **sdk:** preserve Scalar-generated documentation ([791d4fc](https://github.com/tembo/sdk/commit/791d4fccc8cad8a1cb83def292a83b8b2f50b095))
* **sdk:** reference renamed Scalar project ([1840150](https://github.com/tembo/sdk/commit/1840150e4aea902c0d8d832afee5966879f90c1e))
* **sdk:** use a single release PR for review ([999f4b1](https://github.com/tembo/sdk/commit/999f4b1206f8dcc23be4aad898c63a17bd6b78a0))

## 0.2.3 (2026-01-31)

Full Changelog: [v0.2.2...v0.2.3](https://github.com/tembo/sdk/compare/v0.2.2...v0.2.3)

### Chores

* **ci:** upgrade `actions/github-script` ([13e506f](https://github.com/tembo/sdk/commit/13e506f361ee9d4547892b16f9bea810a3515256))
* **internal:** update `actions/checkout` version ([a2ec104](https://github.com/tembo/sdk/commit/a2ec10474da63e9326637b7d3dec132727e558f5))

## 0.2.2 (2026-01-06)

Full Changelog: [v0.2.1...v0.2.2](https://github.com/tembo/sdk/compare/v0.2.1...v0.2.2)

### Features

* **api:** api update ([16d3b82](https://github.com/tembo/sdk/commit/16d3b82e7a429e5e3f7c2b824b0e736423acaf61))

## 0.2.1 (2026-01-05)

Full Changelog: [v0.2.0...v0.2.1](https://github.com/tembo/sdk/compare/v0.2.0...v0.2.1)

### Features

* **api:** api update ([9bd85d3](https://github.com/tembo/sdk/commit/9bd85d32c9fd19f4db12a0ef39f54b55f5703ff4))

## 0.2.0 (2026-01-01)

Full Changelog: [v0.1.3...v0.2.0](https://github.com/tembo/sdk/compare/v0.1.3...v0.2.0)

### Features

* **api:** api update ([2ca3426](https://github.com/tembo/sdk/commit/2ca342681e1f61221fc11ead1e2831240736e6ad))

## 0.1.3 (2025-11-27)

Full Changelog: [v0.1.2...v0.1.3](https://github.com/tembo/sdk/compare/v0.1.2...v0.1.3)

### Chores

* add docs link ([f811f18](https://github.com/tembo/sdk/commit/f811f18f73e825ec24a323285b1157814475c39a))

## 0.1.2 (2025-10-07)

Full Changelog: [v0.1.1...v0.1.2](https://github.com/tembo/sdk/compare/v0.1.1...v0.1.2)

### Chores

* **internal:** use npm pack for build uploads ([665eede](https://github.com/tembo/sdk/commit/665eede92119fa20db6fce5afc88d15a17371607))

## 0.1.1 (2025-10-05)

Full Changelog: [v0.1.0...v0.1.1](https://github.com/tembo/sdk/compare/v0.1.0...v0.1.1)

### Features

* **api:** manual updates ([786b325](https://github.com/tembo/sdk/commit/786b3252ea1c60e06a842684c5077c55fb23e0fe))

## 0.1.0 (2025-10-05)

Full Changelog: [v0.0.8...v0.1.0](https://github.com/tembo/sdk/compare/v0.0.8...v0.1.0)

### Features

* **api:** api update ([67ab02f](https://github.com/tembo/sdk/commit/67ab02fd70abe506b6499b5be8cb9f1dc2fe8b6a))

## 0.0.8 (2025-10-05)

Full Changelog: [v0.0.7...v0.0.8](https://github.com/tembo/sdk/compare/v0.0.7...v0.0.8)

### Features

* **api:** manual updates ([eb121ad](https://github.com/tembo/sdk/commit/eb121ad9be2998611b75b3d52c77772fee9035b5))

## 0.0.7 (2025-10-05)

Full Changelog: [v0.0.6...v0.0.7](https://github.com/tembo/sdk/compare/v0.0.6...v0.0.7)

### Features

* **api:** api update ([c7ecab4](https://github.com/tembo/sdk/commit/c7ecab4641c84e1c55f428de26fbd8e14ce14c7d))
* **api:** manual updates ([ec7a586](https://github.com/tembo/sdk/commit/ec7a586a13b4f902a22b34a3fcbfabe0f8f1608c))


### Chores

* **jsdoc:** fix [@link](https://github.com/link) annotations to refer only to parts of the package‘s public interface ([5344e57](https://github.com/tembo/sdk/commit/5344e5744836d1b21139bc2d8a2fd910428c38e6))

## 0.0.6 (2025-10-03)

Full Changelog: [v0.0.5...v0.0.6](https://github.com/tembo/sdk/compare/v0.0.5...v0.0.6)

### Features

* **api:** api update ([fa315b3](https://github.com/tembo/sdk/commit/fa315b373d3a90a0de18155fbd34736399fa1799))

## 0.0.5 (2025-10-01)

Full Changelog: [v0.0.4...v0.0.5](https://github.com/tembo/sdk/compare/v0.0.4...v0.0.5)

### Features

* **api:** manual updates ([bbfa5df](https://github.com/tembo/sdk/commit/bbfa5dfdbee0db3724ccc6083778a163bcbe4056))

## 0.0.4 (2025-09-30)

Full Changelog: [v0.0.3...v0.0.4](https://github.com/tembo/sdk/compare/v0.0.3...v0.0.4)

### Chores

* update SDK settings ([c558dd7](https://github.com/tembo/sdk/commit/c558dd7e3afc6411dc0a0feb8e07fab13863f51c))

## 0.0.3 (2025-09-30)

Full Changelog: [v0.0.2...v0.0.3](https://github.com/tembo/sdk/compare/v0.0.2...v0.0.3)

### Chores

* update SDK settings ([fe61ca5](https://github.com/tembo/sdk/commit/fe61ca5acc022810ed83f4050c36b65f6d1d334e))

## 0.0.2 (2025-09-30)

Full Changelog: [v0.0.1...v0.0.2](https://github.com/tembo/sdk/compare/v0.0.1...v0.0.2)

### Chores

* sync repo ([c753fc3](https://github.com/tembo/sdk/commit/c753fc351a61b38361030eb089c932da8e49126d))
* update SDK settings ([9d9eaef](https://github.com/tembo/sdk/commit/9d9eaef2160c9636d5c2830697bf4064127fb09b))
* update SDK settings ([1161aa0](https://github.com/tembo/sdk/commit/1161aa0a796625716b3df1737e01f267e429c31c))
* update SDK settings ([c9bfac4](https://github.com/tembo/sdk/commit/c9bfac477594e7c0f684379a4abecb49be6e2850))
