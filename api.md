# Tembo SDK TypeScript API

Complete reference of every operation, grouped by resource. See [the README](./README.md) for usage and configuration.

## Contents

- [`ApiKeys`](#apikeys)
  - [List API keys](#list-api-keys)
  - [Create an API key](#create-an-api-key)
  - [Retrieve an API key](#retrieve-an-api-key)
  - [Update an API key](#update-an-api-key)
  - [Delete an API key](#delete-an-api-key)
- [`Skills`](#skills)
  - [List skills](#list-skills)
  - [Create a skill](#create-a-skill)
  - [Retrieve a skill](#retrieve-a-skill)
  - [Update a skill](#update-a-skill)
  - [Delete a skill](#delete-a-skill)
  - [`Skills Marketplace`](#skills-marketplace)
    - [List marketplace skills](#list-marketplace-skills)
    - [Retrieve a marketplace skill](#retrieve-a-marketplace-skill)
  - [`Skills Shares`](#skills-shares)
    - [List shares](#list-shares)
    - [Share](#share)
    - [Remove a share](#remove-a-share)
- [`Insights`](#insights)
  - [Retrieve insights](#retrieve-insights)
  - [Update insights](#update-insights)
  - [List insight members](#list-insight-members)
  - [List insight repositories](#list-insight-repositories)
  - [List team usage insights](#list-team-usage-insights)
- [`AuditLogs`](#auditlogs)
  - [List organization audit logs](#list-organization-audit-logs)
  - [List audit log filter options](#list-audit-log-filter-options)
- [`Organizations`](#organizations)
  - [Create an organization](#create-an-organization)
  - [Retrieve an organization](#retrieve-an-organization)
  - [Update an organization](#update-an-organization)
  - [Delete an organization](#delete-an-organization)
  - [`Organizations Members`](#organizations-members)
    - [List organization members](#list-organization-members)
    - [Create an organization member](#create-an-organization-member)
    - [Retrieve an organization member](#retrieve-an-organization-member)
    - [Update an organization member](#update-an-organization-member)
    - [Remove an organization member](#remove-an-organization-member)
  - [`Organizations Roles`](#organizations-roles)
    - [List organization roles](#list-organization-roles)
    - [Create a organization role](#create-a-organization-role)
    - [Retrieve an organization role](#retrieve-an-organization-role)
    - [Update a organization role](#update-a-organization-role)
    - [Archive a role with an explicit replacement](#archive-a-role-with-an-explicit-replacement)
  - [`Organizations Teams`](#organizations-teams)
    - [List teams](#list-teams)
    - [Create a team](#create-a-team)
    - [Retrieve a team](#retrieve-a-team)
    - [Rename a team or change its icon](#rename-a-team-or-change-its-icon)
    - [Delete a team, its memberships and its shares](#delete-a-team-its-memberships-and-its-shares)
    - [Add a member to a team](#add-a-member-to-a-team)
    - [Remove a member from a team](#remove-a-member-from-a-team)
  - [`Organizations Secrets`](#organizations-secrets)
    - [List organization secrets](#list-organization-secrets)
    - [Create an organization secret](#create-an-organization-secret)
    - [Retrieve an organization secret](#retrieve-an-organization-secret)
    - [Update an organization secret](#update-an-organization-secret)
    - [Delete an organization secret](#delete-an-organization-secret)
    - [`Organizations Secrets Shares`](#organizations-secrets-shares)
      - [List shares](#list-shares-1)
      - [Share](#share-1)
      - [Remove a share](#remove-a-share-1)
  - [`Organizations Settings`](#organizations-settings)
    - [Retrieve organization settings](#retrieve-organization-settings)
    - [Update organization settings](#update-organization-settings)
    - [Validate organization provider credentials](#validate-organization-provider-credentials)
  - [`Organizations Subscriptions`](#organizations-subscriptions)
    - [Retrieve organization subscriptions](#retrieve-organization-subscriptions)
- [`McpConnections`](#mcpconnections)
  - [List MCP connections](#list-mcp-connections)
  - [Create an MCP connection](#create-an-mcp-connection)
  - [Retrieve an MCP connection](#retrieve-an-mcp-connection)
  - [Update an MCP connection](#update-an-mcp-connection)
  - [Delete an MCP connection](#delete-an-mcp-connection)
  - [Authorize an MCP connection](#authorize-an-mcp-connection)
  - [Test an MCP connection](#test-an-mcp-connection)
  - [`McpConnections Shares`](#mcpconnections-shares)
    - [List shares](#list-shares-2)
    - [Share](#share-2)
    - [Remove a share](#remove-a-share-2)
- [`Memories`](#memories)
  - [List memories](#list-memories)
  - [Create a memory](#create-a-memory)
  - [Retrieve a memory](#retrieve-a-memory)
  - [Update a memory](#update-a-memory)
  - [Delete a memory](#delete-a-memory)
- [`Artifacts`](#artifacts)
  - [List artifacts](#list-artifacts)
  - [Create an artifact](#create-an-artifact)
  - [Retrieve an artifact](#retrieve-an-artifact)
  - [Retrieve a signed asset URL](#retrieve-a-signed-asset-url)
  - [Delete an artifact](#delete-an-artifact)
  - [List file outputs shared with a team](#list-file-outputs-shared-with-a-team)
  - [Read a shared file output](#read-a-shared-file-output)
  - [Download a shared file output](#download-a-shared-file-output)
  - [Prepare a browser attachment download](#prepare-a-browser-attachment-download)
  - [`Artifacts Shares`](#artifacts-shares)
    - [List shares](#list-shares-3)
    - [Share](#share-3)
    - [Remove a share](#remove-a-share-3)
  - [`Artifacts Comments`](#artifacts-comments)
    - [List file output comments](#list-file-output-comments)
    - [Comment on a file output](#comment-on-a-file-output)
    - [Resolve or reopen a file output comment](#resolve-or-reopen-a-file-output-comment)
- [`Messages`](#messages)
  - [List messages](#list-messages)
  - [Create a message](#create-a-message)
  - [Retrieve a message](#retrieve-a-message)
  - [Update a message](#update-a-message)
  - [Delete a message](#delete-a-message)
- [`Models`](#models)
  - [List models](#list-models)
  - [Update a model](#update-a-model)
  - [`Models Shares`](#models-shares)
    - [List shares](#list-shares-4)
    - [Share](#share-4)
    - [Remove a share](#remove-a-share-4)
- [`Runtimes`](#runtimes)
  - [List runtimes](#list-runtimes)
- [`Users`](#users)
  - [Retrieve the current user](#retrieve-the-current-user)
  - [Retrieve a user](#retrieve-a-user)
  - [`Users Settings`](#users-settings)
    - [Retrieve user settings](#retrieve-user-settings)
    - [Update user settings](#update-user-settings)
  - [`Users ConnectedAccounts`](#users-connectedaccounts)
    - [List user connected accounts](#list-user-connected-accounts)
    - [Retrieve a user connected account](#retrieve-a-user-connected-account)
  - [`Users Subscriptions`](#users-subscriptions)
    - [Retrieve user subscriptions](#retrieve-user-subscriptions)
  - [`Users EnvironmentVariables`](#users-environmentvariables)
    - [List personal environment variables](#list-personal-environment-variables)
    - [Create a personal environment variable](#create-a-personal-environment-variable)
    - [Delete a personal environment variable](#delete-a-personal-environment-variable)
  - [`Users ProfilePicture`](#users-profilepicture)
    - [Retrieve a user profile picture](#retrieve-a-user-profile-picture)
    - [Update your profile picture](#update-your-profile-picture)
    - [Delete your profile picture](#delete-your-profile-picture)
- [`Sessions`](#sessions)
  - [List sessions](#list-sessions)
  - [Create a session](#create-a-session)
  - [Retrieve a session](#retrieve-a-session)
  - [Update a session](#update-a-session)
  - [Delete a session](#delete-a-session)
  - [Fork a session](#fork-a-session)
  - [Import a chat as a session](#import-a-chat-as-a-session)
  - [Stop a session](#stop-a-session)
  - [List session events](#list-session-events)
  - [Wait for a session](#wait-for-a-session)
  - [`Sessions Sources`](#sessions-sources)
    - [List session sources](#list-session-sources)
    - [Retrieve a session source](#retrieve-a-session-source)
  - [`Sessions Diffs`](#sessions-diffs)
    - [List session diffs](#list-session-diffs)
    - [Retrieve a session diff](#retrieve-a-session-diff)
  - [`Sessions Inputs`](#sessions-inputs)
    - [List session inputs](#list-session-inputs)
    - [Update a session input](#update-a-session-input)
  - [`Sessions Queue`](#sessions-queue)
    - [Update a session queue](#update-a-session-queue)
  - [`Sessions Commands`](#sessions-commands)
    - [List session commands](#list-session-commands)
  - [`Sessions Shares`](#sessions-shares)
    - [List shares](#list-shares-5)
    - [Share](#share-5)
    - [Remove a share](#remove-a-share-5)
- [`Projects`](#projects)
  - [Update project defaults](#update-project-defaults)
  - [Retrieve project defaults](#retrieve-project-defaults)
  - [List projects](#list-projects)
  - [Create a project](#create-a-project)
  - [Retrieve a project](#retrieve-a-project)
  - [Update a project](#update-a-project)
  - [Delete a project](#delete-a-project)
  - [Duplicate a project](#duplicate-a-project)
  - [`Projects EnvironmentVariables`](#projects-environmentvariables)
    - [List project environment variables](#list-project-environment-variables)
    - [Create project environment variables](#create-project-environment-variables)
    - [Delete a project environment variable](#delete-a-project-environment-variable)
  - [`Projects Snapshots`](#projects-snapshots)
    - [List project snapshots](#list-project-snapshots)
    - [Retrieve a project snapshot](#retrieve-a-project-snapshot)
    - [Update a project snapshot](#update-a-project-snapshot)
    - [Delete a project snapshot](#delete-a-project-snapshot)
  - [`Projects Builds`](#projects-builds)
    - [List project builds](#list-project-builds)
    - [Create a project build](#create-a-project-build)
    - [Retrieve a project build](#retrieve-a-project-build)
    - [Cancel a project build](#cancel-a-project-build)
  - [`Projects Schedules`](#projects-schedules)
    - [List project schedules](#list-project-schedules)
    - [Create a project schedule](#create-a-project-schedule)
    - [Retrieve a project schedule](#retrieve-a-project-schedule)
    - [Update a project schedule](#update-a-project-schedule)
    - [Delete a project schedule](#delete-a-project-schedule)
  - [`Projects Shares`](#projects-shares)
    - [List shares](#list-shares-6)
    - [Share](#share-6)
    - [Remove a share](#remove-a-share-6)
- [`Pins`](#pins)
  - [List pins](#list-pins)
  - [Create a pin](#create-a-pin)
  - [Update a pin](#update-a-pin)
  - [Delete a pin](#delete-a-pin)
- [`PullRequests`](#pullrequests)
  - [List pull requests](#list-pull-requests)
  - [Retrieve a pull request](#retrieve-a-pull-request)
- [`Automations`](#automations)
  - [List automations](#list-automations)
  - [Create an automation](#create-an-automation)
  - [Retrieve an automation](#retrieve-an-automation)
  - [Update an automation](#update-an-automation)
  - [Delete an automation](#delete-an-automation)
  - [`Automations Templates`](#automations-templates)
    - [List automation templates](#list-automation-templates)
    - [Retrieve an automation template](#retrieve-an-automation-template)
  - [`Automations Schedules`](#automations-schedules)
    - [List automation schedules](#list-automation-schedules)
    - [Create an automation schedule](#create-an-automation-schedule)
    - [Retrieve an automation schedule](#retrieve-an-automation-schedule)
    - [Update an automation schedule](#update-an-automation-schedule)
    - [Delete an automation schedule](#delete-an-automation-schedule)
  - [`Automations Triggers`](#automations-triggers)
    - [List automation triggers](#list-automation-triggers)
    - [Create an automation trigger](#create-an-automation-trigger)
    - [Retrieve an automation trigger](#retrieve-an-automation-trigger)
    - [Update an automation trigger](#update-an-automation-trigger)
    - [Delete an automation trigger](#delete-an-automation-trigger)
  - [`Automations Runs`](#automations-runs)
    - [List automation runs](#list-automation-runs)
    - [Create an automation run](#create-an-automation-run)
    - [Retrieve an automation run](#retrieve-an-automation-run)
  - [`Automations ContentRevisions`](#automations-contentrevisions)
    - [List automation instruction revisions](#list-automation-instruction-revisions)
    - [Retrieve an automation instruction revision](#retrieve-an-automation-instruction-revision)
    - [Restore automation instructions](#restore-automation-instructions)
  - [`Automations Shares`](#automations-shares)
    - [List shares](#list-shares-7)
    - [Share](#share-7)
    - [Remove a share](#remove-a-share-7)
- [`Repositories`](#repositories)
  - [List repositories](#list-repositories)
  - [Retrieve a repository](#retrieve-a-repository)
  - [Update a repository](#update-a-repository)
- [`Integrations`](#integrations)
  - [List integrations](#list-integrations)
  - [Create an integration](#create-an-integration)
  - [Retrieve an integration](#retrieve-an-integration)
  - [Update an integration](#update-an-integration)
  - [Delete an integration](#delete-an-integration)
  - [Authorize an integration](#authorize-an-integration)
  - [Test an integration](#test-an-integration)
  - [Sync an integration](#sync-an-integration)
  - [Sync eligible integrations](#sync-eligible-integrations)
  - [Retrieve integration sync status](#retrieve-integration-sync-status)
  - [Retrieve an integration rate limit](#retrieve-an-integration-rate-limit)
  - [List Sentry environments](#list-sentry-environments)
  - [List Slack channels](#list-slack-channels)
  - [`Integrations Providers`](#integrations-providers)
    - [List integration providers](#list-integration-providers)
    - [Discover Snyk organizations](#discover-snyk-organizations)
  - [`Integrations Triggers`](#integrations-triggers)
    - [List integration triggers](#list-integration-triggers)
    - [Retrieve an integration trigger](#retrieve-an-integration-trigger)
    - [List integration trigger filter options](#list-integration-trigger-filter-options)
  - [`Integrations Shares`](#integrations-shares)
    - [List shares](#list-shares-8)
    - [Share](#share-8)
    - [Remove a share](#remove-a-share-8)
- [`Billing`](#billing)
  - [Retrieve billing](#retrieve-billing)
  - [List billing usage](#list-billing-usage)
- [`Budgets`](#budgets)
  - [List budgets](#list-budgets)
  - [Create a budget](#create-a-budget)
  - [Read a budget with current usage](#read-a-budget-with-current-usage)
  - [Update a budget](#update-a-budget)
  - [Delete a budget](#delete-a-budget)
- [`Folders`](#folders)
  - [List folders](#list-folders)
  - [Create a folder](#create-a-folder)
  - [Update a folder](#update-a-folder)
  - [Delete a folder](#delete-a-folder)
- [`Live`](#live)
  - [Authorize a live connection](#authorize-a-live-connection)
  - [Live resource subscriptions](#live-resource-subscriptions)
- [`Bots`](#bots)
  - [List Bots](#list-bots)
  - [Create a Bot](#create-a-bot)
  - [Retrieve a Bot](#retrieve-a-bot)
  - [Change a Bot's instructions, name, avatar, model, effort or fast mode](#change-a-bots-instructions-name-avatar-model-effort-or-fast-mode)
  - [Delete a Bot](#delete-a-bot)
  - [Stop a Bot's current turn](#stop-a-bots-current-turn)
  - [Draft a Bot from a session](#draft-a-bot-from-a-session)
  - [Resume a Bot's stopped turn](#resume-a-bots-stopped-turn)
  - [`Bots Models`](#bots-models)
    - [List available Bot models](#list-available-bot-models)
  - [`Bots Messages`](#bots-messages)
    - [List Bot messages](#list-bot-messages)
    - [Send a message to a Bot](#send-a-message-to-a-bot)
  - [`Bots Exchanges`](#bots-exchanges)
    - [Read the message history with another Bot](#read-the-message-history-with-another-bot)
  - [`Bots Routines`](#bots-routines)
    - [List Bot routines](#list-bot-routines)
    - [Create a routine for a Bot](#create-a-routine-for-a-bot)
    - [Pause or resume a Bot routine](#pause-or-resume-a-bot-routine)
    - [Delete a Bot routine](#delete-a-bot-routine)
  - [`Bots Icon`](#bots-icon)
    - [Retrieve a short-lived URL for a Bot's profile image](#retrieve-a-short-lived-url-for-a-bots-profile-image)
    - [Upload or replace a Bot's profile image](#upload-or-replace-a-bots-profile-image)
    - [Remove a Bot's profile image](#remove-a-bots-profile-image)
  - [`Bots Shares`](#bots-shares)
    - [List shares](#list-shares-9)
    - [Share](#share-9)
    - [Remove a share](#remove-a-share-9)
  - [`Bots McpServers`](#bots-mcpservers)
    - [List a Bot's MCP servers and whether it can use each](#list-a-bots-mcp-servers-and-whether-it-can-use-each)
    - [Remove one of the MCP servers a Bot can use](#remove-one-of-the-mcp-servers-a-bot-can-use)
    - [`Bots McpServers Tools`](#bots-mcpservers-tools)
      - [List the tools one of a Bot's MCP servers gives it](#list-the-tools-one-of-a-bots-mcp-servers-gives-it)
  - [`Bots McpRequests`](#bots-mcprequests)
    - [List a Bot's requests to enable or install MCP servers](#list-a-bots-requests-to-enable-or-install-mcp-servers)
    - [Enable the workspace MCP server a Bot asked for](#enable-the-workspace-mcp-server-a-bot-asked-for)
    - [Remove the MCP server a Bot asked to stop using](#remove-the-mcp-server-a-bot-asked-to-stop-using)
    - [Install the MCP server a Bot asked for: returns where to sign in with OAuth, or connects it with an API key](#install-the-mcp-server-a-bot-asked-for-returns-where-to-sign-in-with-oauth-or-connects-it-with-an-api-key)
    - [Turn down the MCP server a Bot asked for](#turn-down-the-mcp-server-a-bot-asked-for)
  - [`Bots Slack`](#bots-slack)
    - [Whether a Bot has its own Slack app, and whether it can get one](#whether-a-bot-has-its-own-slack-app-and-whether-it-can-get-one)
    - [Create a Bot's own Slack app, or reuse it, and return where to install it](#create-a-bots-own-slack-app-or-reuse-it-and-return-where-to-install-it)
    - [Delete a Bot's own Slack app](#delete-a-bots-own-slack-app)
    - [Connect a Slack app configuration token, so the workspace's Bots can get their own Slack apps](#connect-a-slack-app-configuration-token-so-the-workspaces-bots-can-get-their-own-slack-apps)
    - [Finish installing a Bot's own Slack app, from the page Slack returns to, as the member who started it](#finish-installing-a-bots-own-slack-app-from-the-page-slack-returns-to-as-the-member-who-started-it)
  - [`Bots Templates`](#bots-templates)
    - [List Bot templates](#list-bot-templates)
    - [Retrieve a Bot template](#retrieve-a-bot-template)

## Setup

```ts
import Tembo from '@tembo-io/sdk';

const client = new Tembo({
  apiKey: process.env['TEMBO_API_KEY'], // defaults to the TEMBO_API_KEY env var
});
```

## `ApiKeys`

### List API keys

List active API keys for the current organization.

| Direction | Type |
| --- | --- |
| Request | [`APIKeyListParams`](./src/resources/api-keys.ts) |
| Response | [`APIKeyListResponse`](./src/resources/api-keys.ts) |

```ts
const apiKey = await client.apiKeys.list({
  limit: 50,
});
```

### Create an API key

Create an API key for the current organization. Optionally set `expiresAt` to a future timestamp after which the key stops authenticating requests. The complete token is returned only by this operation.

| Direction | Type |
| --- | --- |
| Request | [`APIKeyCreateParams`](./src/resources/api-keys.ts) |
| Response | [`APIKeyCreateResponse`](./src/resources/api-keys.ts) |

```ts
const apiKey = await client.apiKeys.create();
```

### Retrieve an API key

Retrieve an active API key without exposing its complete token.

| Direction | Type |
| --- | --- |
| Response | [`APIKeyRetrieveResponse`](./src/resources/api-keys.ts) |

```ts
const apiKey = await client.apiKeys.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### Update an API key

Rename an active API key.

| Direction | Type |
| --- | --- |
| Request | [`APIKeyUpdateParams`](./src/resources/api-keys.ts) |
| Response | [`APIKeyUpdateResponse`](./src/resources/api-keys.ts) |

```ts
const apiKey = await client.apiKeys.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  name: 'x',
});
```

### Delete an API key

Revoke an active API key so it can no longer authenticate requests.

| Direction | Type |
| --- | --- |
| Response | [`APIKeyDeleteResponse`](./src/resources/api-keys.ts) |

```ts
const apiKey = await client.apiKeys.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

## `Skills`

### List skills

List organization skills or skills checked into a repository.

| Direction | Type |
| --- | --- |
| Request | [`SkillListParams`](./src/resources/skills/skills.ts) |
| Response | [`SkillListResponse`](./src/resources/skills/skills.ts) |

```ts
const skill = await client.skills.list({
  limit: 50,
  source: 'organization',
});
```

### Create a skill

Create an organization skill with its files.

| Direction | Type |
| --- | --- |
| Request | [`SkillCreateParams`](./src/resources/skills/skills.ts) |
| Response | [`SkillCreateResponse`](./src/resources/skills/skills.ts) |

```ts
const skill = await client.skills.create({
  description: '',
  name: 'x',
  files: [
    {
      content: '',
      encoding: 'utf8',
      filename: 'x',
    },
  ],
});
```

### Retrieve a skill

Retrieve an organization skill and all of its files.

| Direction | Type |
| --- | --- |
| Response | [`SkillRetrieveResponse`](./src/resources/skills/skills.ts) |

```ts
const skill = await client.skills.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### Update a skill

Update an organization skill. When files are provided, they replace the complete file set.

| Direction | Type |
| --- | --- |
| Request | [`SkillUpdateParams`](./src/resources/skills/skills.ts) |
| Response | [`SkillUpdateResponse`](./src/resources/skills/skills.ts) |

```ts
const skill = await client.skills.update('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### Delete a skill

Delete an organization skill.

| Direction | Type |
| --- | --- |
| Response | [`SkillDeleteResponse`](./src/resources/skills/skills.ts) |

```ts
const skill = await client.skills.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### `Skills Marketplace`

#### List marketplace skills

List popular marketplace skills or search the catalog. Results have no continuation cursor.

| Direction | Type |
| --- | --- |
| Request | [`MarketplaceListParams`](./src/resources/skills/marketplace.ts) |
| Response | [`MarketplaceListResponse`](./src/resources/skills/marketplace.ts) |

```ts
const marketplace = await client.skills.marketplace.list({
  limit: 50,
});
```

#### Retrieve a marketplace skill

Retrieve the files and content hash for a marketplace skill. This does not install the skill.

| Direction | Type |
| --- | --- |
| Request | [`MarketplaceRetrieveParams`](./src/resources/skills/marketplace.ts) |
| Response | [`MarketplaceRetrieveResponse`](./src/resources/skills/marketplace.ts) |

```ts
const marketplace = await client.skills.marketplace.retrieve('skillId', {
  source: 'source',
});
```

### `Skills Shares`

#### List shares

List the people, teams and organization this is shared with. Requires Write on it.

| Direction | Type |
| --- | --- |
| Request | [`ShareListParams`](./src/resources/skills/shares.ts) |
| Response | [`ShareListResponse`](./src/resources/skills/shares.ts) |

```ts
const share = await client.skills.shares.list('skillId', {
  limit: 50,
});
```

#### Share

Share with a person, a team or the whole organization. Each member then acts only as far as their role allows. Requires Write on it.

| Direction | Type |
| --- | --- |
| Request | [`ShareCreateParams`](./src/resources/skills/shares.ts) |
| Response | [`ShareCreateResponse`](./src/resources/skills/shares.ts) |

```ts
const share = await client.skills.shares.create('skillId', {
  type: 'user',
  id: 'x',
});
```

#### Remove a share

Stop sharing with one person, team or the organization. Requires Write on it.

| Direction | Type |
| --- | --- |
| Request | [`ShareDeleteParams`](./src/resources/skills/shares.ts) |
| Response | [`ShareDeleteResponse`](./src/resources/skills/shares.ts) |

```ts
const share = await client.skills.shares.delete('shareId', {
  skillId: 'skillId',
});
```

## `Insights`

### Retrieve insights

Retrieve pull request contribution insights and their collection status for the current organization.

| Direction | Type |
| --- | --- |
| Request | [`InsightRetrieveParams`](./src/resources/insights.ts) |
| Response | [`InsightRetrieveResponse`](./src/resources/insights.ts) |

```ts
const insight = await client.insights.retrieve({
  range: '1y',
});
```

### Update insights

Enable or disable pull request insight collection. Enabling starts the initial refresh when needed.

| Direction | Type |
| --- | --- |
| Request | [`InsightUpdateParams`](./src/resources/insights.ts) |
| Response | [`InsightUpdateResponse`](./src/resources/insights.ts) |

```ts
const insight = await client.insights.update({
  enabled: false,
});
```

### List insight members

List organization members included in pull request insights.

| Direction | Type |
| --- | --- |
| Request | [`InsightListMembersParams`](./src/resources/insights.ts) |
| Response | [`InsightListMembersResponse`](./src/resources/insights.ts) |

```ts
const insight = await client.insights.listMembers({
  limit: 50,
  range: '1y',
});
```

### List insight repositories

List repositories included in pull request insights for the current organization.

| Direction | Type |
| --- | --- |
| Request | [`InsightListRepositoriesParams`](./src/resources/insights.ts) |
| Response | [`InsightListRepositoriesResponse`](./src/resources/insights.ts) |

```ts
const insight = await client.insights.listRepositories({
  limit: 50,
  range: '1y',
});
```

### List team usage insights

Compare sessions, turns, tokens, Tembo pull requests, and model cost by current active team membership. Team totals can overlap.

| Direction | Type |
| --- | --- |
| Request | [`InsightListTeamsParams`](./src/resources/insights.ts) |
| Response | [`InsightListTeamsResponse`](./src/resources/insights.ts) |

```ts
const insight = await client.insights.listTeams({
  range: '1y',
  limit: 50,
});
```

## `AuditLogs`

### List organization audit logs

Read retained mutation history for the authenticated organization. Requires organization:audit_log:read.

| Direction | Type |
| --- | --- |
| Request | [`AuditLogListParams`](./src/resources/audit-logs.ts) |
| Response | [`AuditLogListResponse`](./src/resources/audit-logs.ts) |

```ts
const auditLog = await client.auditLogs.list({
  limit: 50,
});
```

### List audit log filter options

Resource and operation pairs recorded for the authenticated organization. Requires organization:audit_log:read.

| Direction | Type |
| --- | --- |
| Response | [`AuditLogListFiltersResponse`](./src/resources/audit-logs.ts) |

```ts
const auditLog = await client.auditLogs.listFilters();
```

## `Organizations`

### Create an organization

Create an organization and make the authenticated user its administrator.

| Direction | Type |
| --- | --- |
| Request | [`OrganizationCreateParams`](./src/resources/organizations/organizations.ts) |
| Response | [`OrganizationCreateResponse`](./src/resources/organizations/organizations.ts) |

```ts
const organization = await client.organizations.create({
  name: 'x',
});
```

### Retrieve an organization

Return self membership and workspace eligibility; include the full profile with organization read permission.

| Direction | Type |
| --- | --- |
| Response | [`OrganizationRetrieveResponse`](./src/resources/organizations/organizations.ts) |

```ts
const organization = await client.organizations.retrieve('organizationId');
```

### Update an organization

Update organization profile fields or onboarding state.

| Direction | Type |
| --- | --- |
| Request | [`OrganizationUpdateParams`](./src/resources/organizations/organizations.ts) |
| Response | [`OrganizationUpdateResponse`](./src/resources/organizations/organizations.ts) |

```ts
const organization = await client.organizations.update('organizationId', {});
```

### Delete an organization

Delete the organization from the identity provider and Tembo.

| Direction | Type |
| --- | --- |
| Response | [`OrganizationDeleteResponse`](./src/resources/organizations/organizations.ts) |

```ts
const organization = await client.organizations.delete('organizationId');
```

### `Organizations Members`

#### List organization members

List active members or pending invitations with cursor pagination.

| Direction | Type |
| --- | --- |
| Request | [`MemberListParams`](./src/resources/organizations/members.ts) |
| Response | [`MemberListResponse`](./src/resources/organizations/members.ts) |

```ts
const member = await client.organizations.members.list('organizationId', {
  limit: 50,
  status: 'active',
});
```

#### Create an organization member

Invite or add a user to an organization with a role.

| Direction | Type |
| --- | --- |
| Request | [`MemberCreateParams`](./src/resources/organizations/members.ts) |
| Response | [`MemberCreateResponse`](./src/resources/organizations/members.ts) |

```ts
const member = await client.organizations.members.create('organizationId', {
  emailAddress: 'user@example.com',
  roleId: 'x',
});
```

#### Retrieve an organization member

Retrieve an active member or pending member invitation.

| Direction | Type |
| --- | --- |
| Request | [`MemberRetrieveParams`](./src/resources/organizations/members.ts) |
| Response | [`MemberRetrieveResponse`](./src/resources/organizations/members.ts) |

```ts
const member = await client.organizations.members.retrieve('memberId', {
  organizationId: 'organizationId',
});
```

#### Update an organization member

Update an organization member role.

| Direction | Type |
| --- | --- |
| Request | [`MemberUpdateParams`](./src/resources/organizations/members.ts) |
| Response | [`MemberUpdateResponse`](./src/resources/organizations/members.ts) |

```ts
const member = await client.organizations.members.update('memberId', {
  organizationId: 'organizationId',
});
```

#### Remove an organization member

Remove an active member or revoke a pending invitation. Pass `me` as the member ID to leave the organization.

| Direction | Type |
| --- | --- |
| Request | [`MemberDeleteParams`](./src/resources/organizations/members.ts) |
| Response | [`MemberDeleteResponse`](./src/resources/organizations/members.ts) |

```ts
const member = await client.organizations.members.delete('memberId', {
  organizationId: 'organizationId',
});
```

### `Organizations Roles`

#### List organization roles

| Direction | Type |
| --- | --- |
| Response | [`RoleListResponse`](./src/resources/organizations/roles.ts) |

```ts
const role = await client.organizations.roles.list('organizationId');
```

#### Create a organization role

| Direction | Type |
| --- | --- |
| Request | [`RoleCreateParams`](./src/resources/organizations/roles.ts) |
| Response | [`RoleCreateResponse`](./src/resources/organizations/roles.ts) |

```ts
const role = await client.organizations.roles.create('organizationId', {
  name: 'x',
  description: '',
  permissions: ['organization:audit_log:read'],
});
```

#### Retrieve an organization role

| Direction | Type |
| --- | --- |
| Request | [`RoleRetrieveParams`](./src/resources/organizations/roles.ts) |
| Response | [`RoleRetrieveResponse`](./src/resources/organizations/roles.ts) |

```ts
const role = await client.organizations.roles.retrieve('roleId', {
  organizationId: 'organizationId',
});
```

#### Update a organization role

| Direction | Type |
| --- | --- |
| Request | [`RoleUpdateParams`](./src/resources/organizations/roles.ts) |
| Response | [`RoleUpdateResponse`](./src/resources/organizations/roles.ts) |

```ts
const role = await client.organizations.roles.update('roleId', {
  organizationId: 'organizationId',
});
```

#### Archive a role with an explicit replacement

| Direction | Type |
| --- | --- |
| Request | [`RoleDeleteParams`](./src/resources/organizations/roles.ts) |
| Response | [`RoleDeleteResponse`](./src/resources/organizations/roles.ts) |

```ts
const role = await client.organizations.roles.delete('roleId', {
  organizationId: 'organizationId',
  replacementRoleId: 'x',
});
```

### `Organizations Teams`

#### List teams

| Direction | Type |
| --- | --- |
| Request | [`TeamListParams`](./src/resources/organizations/teams.ts) |
| Response | [`TeamListResponse`](./src/resources/organizations/teams.ts) |

```ts
const team = await client.organizations.teams.list('organizationId', {
  limit: 50,
});
```

#### Create a team

| Direction | Type |
| --- | --- |
| Request | [`TeamCreateParams`](./src/resources/organizations/teams.ts) |
| Response | [`TeamCreateResponse`](./src/resources/organizations/teams.ts) |

```ts
const team = await client.organizations.teams.create('organizationId', {
  name: 'x',
});
```

#### Retrieve a team

| Direction | Type |
| --- | --- |
| Request | [`TeamRetrieveParams`](./src/resources/organizations/teams.ts) |
| Response | [`TeamRetrieveResponse`](./src/resources/organizations/teams.ts) |

```ts
const team = await client.organizations.teams.retrieve('teamId', {
  organizationId: 'organizationId',
});
```

#### Rename a team or change its icon

| Direction | Type |
| --- | --- |
| Request | [`TeamUpdateParams`](./src/resources/organizations/teams.ts) |
| Response | [`TeamUpdateResponse`](./src/resources/organizations/teams.ts) |

```ts
const team = await client.organizations.teams.update('teamId', {
  organizationId: 'organizationId',
});
```

#### Delete a team, its memberships and its shares

| Direction | Type |
| --- | --- |
| Request | [`TeamDeleteParams`](./src/resources/organizations/teams.ts) |
| Response | [`TeamDeleteResponse`](./src/resources/organizations/teams.ts) |

```ts
const team = await client.organizations.teams.delete('teamId', {
  organizationId: 'organizationId',
});
```

#### Add a member to a team

| Direction | Type |
| --- | --- |
| Request | [`TeamAddMemberParams`](./src/resources/organizations/teams.ts) |
| Response | [`TeamAddMemberResponse`](./src/resources/organizations/teams.ts) |

```ts
const team = await client.organizations.teams.addMember('teamId', {
  organizationId: 'organizationId',
  userId: 'x',
});
```

#### Remove a member from a team

| Direction | Type |
| --- | --- |
| Request | [`TeamRemoveMemberParams`](./src/resources/organizations/teams.ts) |
| Response | [`TeamRemoveMemberResponse`](./src/resources/organizations/teams.ts) |

```ts
const team = await client.organizations.teams.removeMember('userId', {
  organizationId: 'organizationId',
  teamId: 'teamId',
});
```

### `Organizations Secrets`

#### List organization secrets

List redacted organization secret summaries with cursor pagination.

| Direction | Type |
| --- | --- |
| Request | [`SecretListParams`](./src/resources/organizations/secrets/secrets.ts) |
| Response | [`SecretListResponse`](./src/resources/organizations/secrets/secrets.ts) |

```ts
const secret = await client.organizations.secrets.list('organizationId', {
  limit: 50,
});
```

#### Create an organization secret

Create an encrypted organization secret.

| Direction | Type |
| --- | --- |
| Request | [`SecretCreateParams`](./src/resources/organizations/secrets/secrets.ts) |
| Response | [`SecretCreateResponse`](./src/resources/organizations/secrets/secrets.ts) |

```ts
const secret = await client.organizations.secrets.create('organizationId', {
  key: 'x',
  value: 'x',
});
```

#### Retrieve an organization secret

Retrieve a redacted organization secret summary.

| Direction | Type |
| --- | --- |
| Request | [`SecretRetrieveParams`](./src/resources/organizations/secrets/secrets.ts) |
| Response | [`SecretRetrieveResponse`](./src/resources/organizations/secrets/secrets.ts) |

```ts
const secret = await client.organizations.secrets.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  organizationId: 'organizationId',
});
```

#### Update an organization secret

Update a secret name, encrypted value, or both.

| Direction | Type |
| --- | --- |
| Request | [`SecretUpdateParams`](./src/resources/organizations/secrets/secrets.ts) |
| Response | [`SecretUpdateResponse`](./src/resources/organizations/secrets/secrets.ts) |

```ts
const secret = await client.organizations.secrets.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  organizationId: 'organizationId',
});
```

#### Delete an organization secret

Delete an organization secret.

| Direction | Type |
| --- | --- |
| Request | [`SecretDeleteParams`](./src/resources/organizations/secrets/secrets.ts) |
| Response | [`SecretDeleteResponse`](./src/resources/organizations/secrets/secrets.ts) |

```ts
const secret = await client.organizations.secrets.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  organizationId: 'organizationId',
});
```

#### `Organizations Secrets Shares`

##### List shares

List the people, teams and organization this is shared with. Requires Write on it.

| Direction | Type |
| --- | --- |
| Request | [`ShareListParams`](./src/resources/organizations/secrets/shares.ts) |
| Response | [`ShareListResponse`](./src/resources/organizations/secrets/shares.ts) |

```ts
const share = await client.organizations.secrets.shares.list('secretId', {
  organizationId: 'organizationId',
  limit: 50,
});
```

##### Share

Share with a person, a team or the whole organization. Each member then acts only as far as their role allows. Requires Write on it.

| Direction | Type |
| --- | --- |
| Request | [`ShareCreateParams`](./src/resources/organizations/secrets/shares.ts) |
| Response | [`ShareCreateResponse`](./src/resources/organizations/secrets/shares.ts) |

```ts
const share = await client.organizations.secrets.shares.create('secretId', {
  organizationId: 'organizationId',
  body: {
    type: 'user',
    id: 'x',
  },
});
```

##### Remove a share

Stop sharing with one person, team or the organization. Requires Write on it.

| Direction | Type |
| --- | --- |
| Request | [`ShareDeleteParams`](./src/resources/organizations/secrets/shares.ts) |
| Response | [`ShareDeleteResponse`](./src/resources/organizations/secrets/shares.ts) |

```ts
const share = await client.organizations.secrets.shares.delete('shareId', {
  organizationId: 'organizationId',
  secretId: 'secretId',
});
```

### `Organizations Settings`

#### Retrieve organization settings

Retrieve effective organization settings, including defaults for settings that have not been configured.

| Direction | Type |
| --- | --- |
| Response | [`SettingRetrieveResponse`](./src/resources/organizations/settings.ts) |

```ts
const setting = await client.organizations.settings.retrieve('organizationId');
```

#### Update organization settings

Configure organization defaults for agent/model, VM size and keep-alive; inference credentials and subscription fallback; agent prompts and commit/PR instructions; bot feedback, signing, reports, and insights. Only supplied settings are changed.

| Direction | Type |
| --- | --- |
| Request | [`SettingUpdateParams`](./src/resources/organizations/settings.ts) |
| Response | [`SettingUpdateResponse`](./src/resources/organizations/settings.ts) |

```ts
const setting = await client.organizations.settings.update('organizationId', {});
```

#### Validate organization provider credentials

Validate supplied or stored inference provider credentials for an organization without returning them. The provider must be available on the organization’s plan.

| Direction | Type |
| --- | --- |
| Request | [`SettingValidateCredentialsParams`](./src/resources/organizations/settings.ts) |
| Response | [`SettingValidateCredentialsResponse`](./src/resources/organizations/settings.ts) |

```ts
const setting = await client.organizations.settings.validateCredentials('organizationId', {
  provider: 'anthropic',
  apiKey: '',
});
```

### `Organizations Subscriptions`

#### Retrieve organization subscriptions

Retrieve connection statuses and available ChatGPT and Claude usage. Provider usage errors are reported without failing the response.

| Direction | Type |
| --- | --- |
| Response | [`SubscriptionRetrieveResponse`](./src/resources/organizations/subscriptions.ts) |

```ts
const subscription = await client.organizations.subscriptions.retrieve('organizationId');
```

## `McpConnections`

### List MCP connections

List MCP connections for the current organization with cursor pagination and optional search by name or URL. Command arguments, headers, and environment configuration are omitted.

| Direction | Type |
| --- | --- |
| Request | [`McpConnectionListParams`](./src/resources/mcp-connections/mcp-connections.ts) |
| Response | [`McpConnectionListResponse`](./src/resources/mcp-connections/mcp-connections.ts) |

```ts
const mcpConnection = await client.mcpConnections.list({
  limit: 50,
});
```

### Create an MCP connection

Create a new stdio or Streamable HTTP MCP connection. Remote connections support OAuth, Client Credentials (M2M), static headers, or Google ID tokens (self-hosted) and begin authorization when required; stdio commands are stored but never executed by this API.

| Direction | Type |
| --- | --- |
| Request | [`McpConnectionCreateParams`](./src/resources/mcp-connections/mcp-connections.ts) |
| Response | [`McpConnectionCreateResponse`](./src/resources/mcp-connections/mcp-connections.ts) |

```ts
const mcpConnection = await client.mcpConnections.create({
  name: 'x',
  args: [],
  command: 'x',
  type: 'stdio',
  personal: false,
});
```

### Retrieve an MCP connection

Retrieve MCP connection configuration and authentication details. Stored header values, environment values, OAuth tokens, and client secrets are never returned.

| Direction | Type |
| --- | --- |
| Response | [`McpConnectionRetrieveResponse`](./src/resources/mcp-connections/mcp-connections.ts) |

```ts
const mcpConnection = await client.mcpConnections.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### Update an MCP connection

Update MCP configuration, including OAuth, Client Credentials (M2M), static-header, or Google ID token authentication. Supplied headers merge by key only for unchanged-server static_headers authentication; otherwise they are replaced. Environment values merge by key, null values remove individual keys, and a null environment clears all variables. Hidden credentials are preserved unless explicitly changed or authentication is replaced; changing a remote server URL clears credentials for the old server. Call authorize explicitly after changing the server or authentication to reconnect.

| Direction | Type |
| --- | --- |
| Request | [`McpConnectionUpdateParams`](./src/resources/mcp-connections/mcp-connections.ts) |
| Response | [`McpConnectionUpdateResponse`](./src/resources/mcp-connections/mcp-connections.ts) |

```ts
const mcpConnection = await client.mcpConnections.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  type: 'remote',
});
```

### Delete an MCP connection

Delete an MCP connection in the current organization.

| Direction | Type |
| --- | --- |
| Response | [`McpConnectionDeleteResponse`](./src/resources/mcp-connections/mcp-connections.ts) |

```ts
const mcpConnection = await client.mcpConnections.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### Authorize an MCP connection

Connect or authorize a remote Streamable HTTP MCP connection, returning an OAuth URL when user authorization is required. Stdio connections are rejected because this action cannot authorize them.

| Direction | Type |
| --- | --- |
| Response | [`McpConnectionAuthorizeResponse`](./src/resources/mcp-connections/mcp-connections.ts) |

```ts
const mcpConnection = await client.mcpConnections.authorize('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### Test an MCP connection

Test a remote MCP connection by connecting to its server. Stdio connections are rejected because the API does not execute arbitrary local commands.

| Direction | Type |
| --- | --- |
| Response | [`McpConnectionTestResponse`](./src/resources/mcp-connections/mcp-connections.ts) |

```ts
const mcpConnection = await client.mcpConnections.test('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### `McpConnections Shares`

#### List shares

List the people, teams and organization this is shared with. Requires Write on it.

| Direction | Type |
| --- | --- |
| Request | [`ShareListParams`](./src/resources/mcp-connections/shares.ts) |
| Response | [`ShareListResponse`](./src/resources/mcp-connections/shares.ts) |

```ts
const share = await client.mcpConnections.shares.list('mcpConnectionId', {
  limit: 50,
});
```

#### Share

Share with a person, a team or the whole organization. Each member then acts only as far as their role allows. Requires Write on it.

| Direction | Type |
| --- | --- |
| Request | [`ShareCreateParams`](./src/resources/mcp-connections/shares.ts) |
| Response | [`ShareCreateResponse`](./src/resources/mcp-connections/shares.ts) |

```ts
const share = await client.mcpConnections.shares.create('mcpConnectionId', {
  type: 'user',
  id: 'x',
});
```

#### Remove a share

Stop sharing with one person, team or the organization. Requires Write on it.

| Direction | Type |
| --- | --- |
| Request | [`ShareDeleteParams`](./src/resources/mcp-connections/shares.ts) |
| Response | [`ShareDeleteResponse`](./src/resources/mcp-connections/shares.ts) |

```ts
const share = await client.mcpConnections.shares.delete('shareId', {
  mcpConnectionId: 'mcpConnectionId',
});
```

## `Memories`

### List memories

List your active persistent memories. Optionally search by query or filter by type.

| Direction | Type |
| --- | --- |
| Request | [`MemoryListParams`](./src/resources/memories.ts) |
| Response | [`MemoryListResponse`](./src/resources/memories.ts) |

```ts
const memory = await client.memories.list({
  limit: 50,
});
```

### Create a memory

Save a persistent memory for yourself across sessions. Memory names are unique per user.

| Direction | Type |
| --- | --- |
| Request | [`MemoryCreateParams`](./src/resources/memories.ts) |
| Response | [`MemoryCreateResponse`](./src/resources/memories.ts) |

```ts
const memory = await client.memories.create({
  description: 'x',
  type: 'user',
  content: 'x',
  name: '',
});
```

### Retrieve a memory

Retrieve the full content and revision of one of your persistent memories.

| Direction | Type |
| --- | --- |
| Request | [`MemoryRetrieveParams`](./src/resources/memories.ts) |
| Response | [`MemoryRetrieveResponse`](./src/resources/memories.ts) |

```ts
const memory = await client.memories.retrieve('name');
```

### Update a memory

Update content, description or type. Pass the revision last retrieved to prevent overwriting concurrent changes.

| Direction | Type |
| --- | --- |
| Request | [`MemoryUpdateParams`](./src/resources/memories.ts) |
| Response | [`MemoryUpdateResponse`](./src/resources/memories.ts) |

```ts
const memory = await client.memories.update('name', {
  expectedRevision: 1,
});
```

### Delete a memory

Archive one of your persistent memories, provided its revision has not changed.

| Direction | Type |
| --- | --- |
| Request | [`MemoryDeleteParams`](./src/resources/memories.ts) |
| Response | [`MemoryDeleteResponse`](./src/resources/memories.ts) |

```ts
const memory = await client.memories.delete('name', {
  expectedRevision: 1,
});
```

## `Artifacts`

### List artifacts

List organization artifacts with optional session and type filters.

| Direction | Type |
| --- | --- |
| Request | [`ArtifactListParams`](./src/resources/artifacts/artifacts.ts) |
| Response | [`ArtifactListResponse`](./src/resources/artifacts/artifacts.ts) |

```ts
const artifact = await client.artifacts.list({
  limit: 50,
});
```

### Create an artifact

Create a file artifact for a session from inline content or an uploaded asset.

| Direction | Type |
| --- | --- |
| Request | [`ArtifactCreateParams`](./src/resources/artifacts/artifacts.ts) |
| Response | [`ArtifactCreateResponse`](./src/resources/artifacts/artifacts.ts) |

```ts
const artifact = await client.artifacts.create({
  title: 'x',
  output: {
    type: 'html',
    content: 'x',
  },
  sessionId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
});
```

### Retrieve an artifact

Retrieve an organization artifact by ID.

| Direction | Type |
| --- | --- |
| Response | [`ArtifactRetrieveResponse`](./src/resources/artifacts/artifacts.ts) |

```ts
const artifact = await client.artifacts.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### Retrieve a signed asset URL

Get a fresh signed download URL for an uploaded session asset by its asset ID.

| Direction | Type |
| --- | --- |
| Response | [`ArtifactRetrieveAssetURLResponse`](./src/resources/artifacts/artifacts.ts) |

```ts
const artifact = await client.artifacts.retrieveAssetURL('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### Delete an artifact

Delete an organization artifact and its backing asset when present.

| Direction | Type |
| --- | --- |
| Response | [`ArtifactDeleteResponse`](./src/resources/artifacts/artifacts.ts) |

```ts
const artifact = await client.artifacts.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### List file outputs shared with a team

List readable static file outputs independently shared with this team, without session or storage metadata.

| Direction | Type |
| --- | --- |
| Request | [`ArtifactListOutputsParams`](./src/resources/artifacts/artifacts.ts) |
| Response | [`ArtifactListOutputsResponse`](./src/resources/artifacts/artifacts.ts) |

```ts
const artifact = await client.artifacts.listOutputs({
  limit: 50,
  teamId: 'teamId',
});
```

### Read a shared file output

Read static file metadata through session access or a direct grant, without conversation or signed asset URLs.

| Direction | Type |
| --- | --- |
| Response | [`ArtifactRetrieveOutputResponse`](./src/resources/artifacts/artifacts.ts) |

```ts
const artifact = await client.artifacts.retrieveOutput('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### Download a shared file output

Authorize each request and stream only the exact artifact file. Existing issued bearer URLs retain their original lifetime.

```ts
await client.artifacts.downloadOutput('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### Prepare a browser attachment download

Issue a 30-second ticket for this artifact content route only. Delivery rechecks current membership, role and artifact access; storage URLs stay private.

| Direction | Type |
| --- | --- |
| Response | [`ArtifactCreateDownloadResponse`](./src/resources/artifacts/artifacts.ts) |

```ts
const artifact = await client.artifacts.createDownload('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### `Artifacts Shares`

#### List shares

List the people, teams and organization this is shared with. Requires Write on it.

| Direction | Type |
| --- | --- |
| Request | [`ShareListParams`](./src/resources/artifacts/shares.ts) |
| Response | [`ShareListResponse`](./src/resources/artifacts/shares.ts) |

```ts
const share = await client.artifacts.shares.list('artifactId', {
  limit: 50,
});
```

#### Share

Share with a person, a team or the whole organization. Each member then acts only as far as their role allows. Requires Write on it.

| Direction | Type |
| --- | --- |
| Request | [`ShareCreateParams`](./src/resources/artifacts/shares.ts) |
| Response | [`ShareCreateResponse`](./src/resources/artifacts/shares.ts) |

```ts
const share = await client.artifacts.shares.create('artifactId', {
  type: 'user',
  id: 'x',
});
```

#### Remove a share

Stop sharing with one person, team or the organization. Requires Write on it.

| Direction | Type |
| --- | --- |
| Request | [`ShareDeleteParams`](./src/resources/artifacts/shares.ts) |
| Response | [`ShareDeleteResponse`](./src/resources/artifacts/shares.ts) |

```ts
const share = await client.artifacts.shares.delete('shareId', {
  artifactId: 'artifactId',
});
```

### `Artifacts Comments`

#### List file output comments

List review comments on a file output readable through session access or a direct grant.

| Direction | Type |
| --- | --- |
| Request | [`CommentListParams`](./src/resources/artifacts/comments.ts) |
| Response | [`CommentListResponse`](./src/resources/artifacts/comments.ts) |

```ts
const comment = await client.artifacts.comments.list('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  limit: 50,
});
```

#### Comment on a file output

Leave review feedback, optionally quoting selected text, on a readable file output.

| Direction | Type |
| --- | --- |
| Request | [`CommentCreateParams`](./src/resources/artifacts/comments.ts) |
| Response | [`CommentCreateResponse`](./src/resources/artifacts/comments.ts) |

```ts
const comment = await client.artifacts.comments.create('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  content: 'x',
});
```

#### Resolve or reopen a file output comment

Mark a review comment on a readable file output resolved or open.

| Direction | Type |
| --- | --- |
| Request | [`CommentUpdateParams`](./src/resources/artifacts/comments.ts) |
| Response | [`CommentUpdateResponse`](./src/resources/artifacts/comments.ts) |

```ts
const comment = await client.artifacts.comments.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  artifactId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
  resolved: false,
});
```

## `Messages`

### List messages

List organization messages with optional session and thread filters.

| Direction | Type |
| --- | --- |
| Request | [`MessageListParams`](./src/resources/messages.ts) |
| Response | [`MessageListResponse`](./src/resources/messages.ts) |

```ts
const message = await client.messages.list({
  limit: 50,
});
```

### Create a message

Send a task or follow-up message to an existing session, resume work, or steer an active agent turn using deliveryMode. The agent works in the background: call waitForSession to be notified when it finishes.

| Direction | Type |
| --- | --- |
| Request | [`MessageCreateParams`](./src/resources/messages.ts) |
| Response | [`MessageCreateResponse`](./src/resources/messages.ts) |

```ts
const message = await client.messages.create({
  content: 'x',
  sessionId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
});
```

### Retrieve a message

Retrieve an organization message by ID.

| Direction | Type |
| --- | --- |
| Response | [`MessageRetrieveResponse`](./src/resources/messages.ts) |

```ts
const message = await client.messages.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### Update a message

Update message content before its queued processing has started.

| Direction | Type |
| --- | --- |
| Request | [`MessageUpdateParams`](./src/resources/messages.ts) |
| Response | [`MessageUpdateResponse`](./src/resources/messages.ts) |

```ts
const message = await client.messages.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {});
```

### Delete a message

Delete a message and cancel its queued jobs, runtime turns, and active sandbox sessions.

| Direction | Type |
| --- | --- |
| Response | [`MessageDeleteResponse`](./src/resources/messages.ts) |

```ts
const message = await client.messages.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

## `Models`

### List models

List the models available to the current organization, including enablement and inference-provider access.

| Direction | Type |
| --- | --- |
| Request | [`ModelListParams`](./src/resources/models/models.ts) |
| Response | [`ModelListResponse`](./src/resources/models/models.ts) |

```ts
const model = await client.models.list({
  limit: 50,
});
```

### Update a model

Manage workspace model access and provider.

| Direction | Type |
| --- | --- |
| Request | [`ModelUpdateParams`](./src/resources/models/models.ts) |
| Response | [`ModelUpdateResponse`](./src/resources/models/models.ts) |

```ts
const model = await client.models.update('modelName', {});
```

### `Models Shares`

#### List shares

List the people, teams and organization this is shared with. Requires Write on it.

| Direction | Type |
| --- | --- |
| Request | [`ShareListParams`](./src/resources/models/shares.ts) |
| Response | [`ShareListResponse`](./src/resources/models/shares.ts) |

```ts
const share = await client.models.shares.list('modelId', {
  limit: 50,
});
```

#### Share

Share with a person, a team or the whole organization. Each member then acts only as far as their role allows. Requires Write on it.

| Direction | Type |
| --- | --- |
| Request | [`ShareCreateParams`](./src/resources/models/shares.ts) |
| Response | [`ShareCreateResponse`](./src/resources/models/shares.ts) |

```ts
const share = await client.models.shares.create('modelId', {
  type: 'user',
  id: 'x',
});
```

#### Remove a share

Stop sharing with one person, team or the organization. Requires Write on it.

| Direction | Type |
| --- | --- |
| Request | [`ShareDeleteParams`](./src/resources/models/shares.ts) |
| Response | [`ShareDeleteResponse`](./src/resources/models/shares.ts) |

```ts
const share = await client.models.shares.delete('shareId', {
  modelId: 'modelId',
});
```

## `Runtimes`

### List runtimes

List execution runtimes and their compatible model references for the current organization.

| Direction | Type |
| --- | --- |
| Request | [`RuntimeListParams`](./src/resources/runtimes.ts) |
| Response | [`RuntimeListResponse`](./src/resources/runtimes.ts) |

```ts
const runtime = await client.runtimes.list({
  limit: 50,
});
```

## `Users`

### Retrieve the current user

Retrieve the authenticated user.

| Direction | Type |
| --- | --- |
| Response | [`UserMeResponse`](./src/resources/users/users.ts) |

```ts
const user = await client.users.me();
```

### Retrieve a user

Retrieve a user profile visible to the caller.

| Direction | Type |
| --- | --- |
| Response | [`UserRetrieveResponse`](./src/resources/users/users.ts) |

```ts
const user = await client.users.retrieve('userId');
```

### `Users Settings`

#### Retrieve user settings

Retrieve user preferences without exposing stored credentials.

| Direction | Type |
| --- | --- |
| Response | [`SettingRetrieveResponse`](./src/resources/users/settings.ts) |

```ts
const setting = await client.users.settings.retrieve('userId');
```

#### Update user settings

Configure personal agent/model and project defaults, system instructions, follow-up queue/steer behavior, VM restart, commit signing/attribution, notifications, themes, and review layout. Updates preserve unrelated settings.

| Direction | Type |
| --- | --- |
| Request | [`SettingUpdateParams`](./src/resources/users/settings.ts) |
| Response | [`SettingUpdateResponse`](./src/resources/users/settings.ts) |

```ts
const setting = await client.users.settings.update('userId');
```

### `Users ConnectedAccounts`

#### List user connected accounts

List the user identity-provider accounts without returning credentials.

| Direction | Type |
| --- | --- |
| Request | [`ConnectedAccountListParams`](./src/resources/users/connected-accounts.ts) |
| Response | [`ConnectedAccountListResponse`](./src/resources/users/connected-accounts.ts) |

```ts
const connectedAccount = await client.users.connectedAccounts.list('userId', {
  limit: 50,
});
```

#### Retrieve a user connected account

Retrieve one identity-provider account without returning credentials.

| Direction | Type |
| --- | --- |
| Request | [`ConnectedAccountRetrieveParams`](./src/resources/users/connected-accounts.ts) |
| Response | [`ConnectedAccountRetrieveResponse`](./src/resources/users/connected-accounts.ts) |

```ts
const connectedAccount = await client.users.connectedAccounts.retrieve('connectedAccountId', {
  userId: 'userId',
});
```

### `Users Subscriptions`

#### Retrieve user subscriptions

Retrieve connection statuses and available ChatGPT and Claude usage. Provider usage errors are reported without failing the response.

| Direction | Type |
| --- | --- |
| Response | [`SubscriptionRetrieveResponse`](./src/resources/users/subscriptions.ts) |

```ts
const subscription = await client.users.subscriptions.retrieve('userId');
```

### `Users EnvironmentVariables`

#### List personal environment variables

List your personal environment variables in the current organization. Values are never returned.

| Direction | Type |
| --- | --- |
| Response | [`EnvironmentVariableListResponse`](./src/resources/users/environment-variables.ts) |

```ts
const environmentVariable = await client.users.environmentVariables.list('userId');
```

#### Create a personal environment variable

Store an encrypted environment variable that is injected into every session you start in the current organization.

| Direction | Type |
| --- | --- |
| Request | [`EnvironmentVariableCreateParams`](./src/resources/users/environment-variables.ts) |
| Response | [`EnvironmentVariableCreateResponse`](./src/resources/users/environment-variables.ts) |

```ts
const environmentVariable = await client.users.environmentVariables.create('userId', {
  key: 'x',
  value: 'x',
});
```

#### Delete a personal environment variable

Permanently delete a personal environment variable. Sessions started afterwards no longer receive it.

| Direction | Type |
| --- | --- |
| Request | [`EnvironmentVariableDeleteParams`](./src/resources/users/environment-variables.ts) |
| Response | [`EnvironmentVariableDeleteResponse`](./src/resources/users/environment-variables.ts) |

```ts
const environmentVariable = await client.users.environmentVariables.delete(
  '7c9e6679-7425-40de-944b-e07fc1f90ae7',
  {
    userId: 'userId',
  },
);
```

### `Users ProfilePicture`

#### Retrieve a user profile picture

Redirect to a user's profile picture. Signed URLs are valid for one hour.

```ts
await client.users.profilePicture.retrieve('userId');
```

#### Update your profile picture

Upload a JPEG, PNG, GIF, or WebP profile picture up to 5 MB.

| Direction | Type |
| --- | --- |
| Request | [`ProfilePictureUpdateParams`](./src/resources/users/profile-picture.ts) |
| Response | [`ProfilePictureUpdateResponse`](./src/resources/users/profile-picture.ts) |

```ts
const profilePicture = await client.users.profilePicture.update('userId', {
  file: new File(['file'], 'file'),
});
```

#### Delete your profile picture

Delete your profile picture. This succeeds if no picture exists.

| Direction | Type |
| --- | --- |
| Response | [`ProfilePictureDeleteResponse`](./src/resources/users/profile-picture.ts) |

```ts
const profilePicture = await client.users.profilePicture.delete('userId');
```

## `Sessions`

### List sessions

List and search sessions, including active or archived sessions, with repository, project, creator, and source filters and cursor pagination.

| Direction | Type |
| --- | --- |
| Request | [`SessionListParams`](./src/resources/sessions/sessions.ts) |
| Response | [`SessionListResponse`](./src/resources/sessions/sessions.ts) |

```ts
const session = await client.sessions.list({
  limit: 50,
  includeArchived: true,
  includeTotal: false,
  sortBy: 'lastQueuedAt',
  state: 'all',
});
```

### Create a session

Create a session for a task. Provide the initial prompt in description and optionally configure its repositories, agent, and Build (normal) or Plan (planning) mode. New sessions are private to their creator until shared through grants. The agent works in the background: call waitForSession to be notified when it finishes.

| Direction | Type |
| --- | --- |
| Request | [`SessionCreateParams`](./src/resources/sessions/sessions.ts) |
| Response | [`SessionCreateResponse`](./src/resources/sessions/sessions.ts) |

```ts
const session = await client.sessions.create({
  description: 'Fix the authentication bug in the login component',
  projectId: 'your-project-id',
  agent: 'claudeCode:claude-fable-5-1',
  codeRepositoryIds: ['123e4567-e89b-12d3-a456-426614174000'],
  baseBranch: 'main',
  targetBranch: 'main',
  visibility: 'private',
  mcpServers: [],
});
```

### Retrieve a session

Retrieve a session you have permission to access.

| Direction | Type |
| --- | --- |
| Response | [`SessionRetrieveResponse`](./src/resources/sessions/sessions.ts) |

```ts
const session = await client.sessions.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### Update a session

Update a session: archive or restore it, set priority, rename it, change agent/model, switch between Build (normal) and Plan (planning) modes, or configure its workspace and branches. Share it through its sharing subresource; the deprecated visibility field remains for older clients. Archiving uses level=0; restoring archived sessions uses level=1 and does not restart work. Use pins to pin or unpin sessions. Submit memoryMb alone to request asynchronous memory growth for a running adaptive sandbox within project limits; sandbox metrics report progress.

| Direction | Type |
| --- | --- |
| Request | [`SessionUpdateParams`](./src/resources/sessions/sessions.ts) |
| Response | [`SessionUpdateResponse`](./src/resources/sessions/sessions.ts) |

```ts
const session = await client.sessions.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {});
```

### Delete a session

Archive a session and stop its VM without permanently deleting it. Equivalent to updateSession with level=0; restore with updateSession and level=1.

| Direction | Type |
| --- | --- |
| Response | [`SessionDeleteResponse`](./src/resources/sessions/sessions.ts) |

```ts
const session = await client.sessions.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### Fork a session

Create an independent session from a fresh workspace snapshot, or the latest saved snapshot when stopped, without replaying messages or adding context. The fork returns right away and its messages queue until its workspace finishes booting.

| Direction | Type |
| --- | --- |
| Request | [`SessionForkParams`](./src/resources/sessions/sessions.ts) |
| Response | [`SessionForkResponse`](./src/resources/sessions/sessions.ts) |

```ts
const session = await client.sessions.fork('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### Import a chat as a session

Create a private session from a chat in another coding agent app, such as Conductor, with its messages and agent activity. No agent run starts until a follow-up is sent, which receives the imported history as context. Importing the same chat again returns the existing session.

| Direction | Type |
| --- | --- |
| Request | [`SessionImportParams`](./src/resources/sessions/sessions.ts) |
| Response | [`SessionImportResponse`](./src/resources/sessions/sessions.ts) |

```ts
const session = await client.sessions.import({
  source: 'conductor',
  externalId: 'x',
  title: 'x',
  messages: [
    {
      id: 'x',
      role: 'user',
      content: '',
      sentAt: '2024-01-01T00:00:00.000Z',
    },
  ],
});
```

### Stop a session

Interrupt active session work without archiving it. Continue with the next queued message, or set cancelQueued=true to cancel pending messages too.

| Direction | Type |
| --- | --- |
| Request | [`SessionStopParams`](./src/resources/sessions/sessions.ts) |
| Response | [`SessionStopResponse`](./src/resources/sessions/sessions.ts) |

```ts
const session = await client.sessions.stop('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### List session events

List recorded session stream events with cursor pagination.

| Direction | Type |
| --- | --- |
| Request | [`SessionListEventsParams`](./src/resources/sessions/sessions.ts) |
| Response | [`SessionListEventsResponse`](./src/resources/sessions/sessions.ts) |

```ts
const session = await client.sessions.listEvents('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  limit: 50,
});
```

### Wait for a session

Be notified when a session's work is done, instead of polling it: the request stays open and returns as soon as the session finishes or needs input, with the agent's final reply. If it returns timedOut, the session is still working; call it again. Follow-ups already queued count as work to wait for. Bots don't need it: sessions they start report back to them.

| Direction | Type |
| --- | --- |
| Request | [`SessionWaitParams`](./src/resources/sessions/sessions.ts) |
| Response | [`SessionWaitResponse`](./src/resources/sessions/sessions.ts) |

```ts
const session = await client.sessions.wait('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  timeoutSeconds: 50,
});
```

### `Sessions Sources`

#### List session sources

List session sources in the authenticated organization.

| Direction | Type |
| --- | --- |
| Request | [`SourceListParams`](./src/resources/sessions/sources.ts) |
| Response | [`SourceListResponse`](./src/resources/sessions/sources.ts) |

```ts
const source = await client.sessions.sources.list({
  limit: 50,
  includeTotal: false,
});
```

#### Retrieve a session source

Retrieve one session source.

| Direction | Type |
| --- | --- |
| Response | [`SourceRetrieveResponse`](./src/resources/sessions/sources.ts) |

```ts
const source = await client.sessions.sources.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### `Sessions Diffs`

#### List session diffs

List recorded session diff metadata with cursor pagination.

| Direction | Type |
| --- | --- |
| Request | [`DiffListParams`](./src/resources/sessions/diffs.ts) |
| Response | [`DiffListResponse`](./src/resources/sessions/diffs.ts) |

```ts
const diff = await client.sessions.diffs.list('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  limit: 50,
});
```

#### Retrieve a session diff

Retrieve one recorded session diff and its content.

| Direction | Type |
| --- | --- |
| Request | [`DiffRetrieveParams`](./src/resources/sessions/diffs.ts) |
| Response | [`DiffRetrieveResponse`](./src/resources/sessions/diffs.ts) |

```ts
const diff = await client.sessions.diffs.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  sessionId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
});
```

### `Sessions Inputs`

#### List session inputs

List pending questions for the active session agent.

| Direction | Type |
| --- | --- |
| Response | [`InputListResponse`](./src/resources/sessions/inputs.ts) |

```ts
const input = await client.sessions.inputs.list('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

#### Update a session input

Answer a pending session question.

| Direction | Type |
| --- | --- |
| Request | [`InputUpdateParams`](./src/resources/sessions/inputs.ts) |
| Response | [`InputUpdateResponse`](./src/resources/sessions/inputs.ts) |

```ts
const input = await client.sessions.inputs.update('inputId', {
  sessionId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
  answers: {},
});
```

### `Sessions Queue`

#### Update a session queue

Replace the order of messages waiting in a session queue.

| Direction | Type |
| --- | --- |
| Request | [`QueueUpdateParams`](./src/resources/sessions/queue.ts) |
| Response | [`QueueUpdateResponse`](./src/resources/sessions/queue.ts) |

```ts
const queue = await client.sessions.queue.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  messageIds: ['7c9e6679-7425-40de-944b-e07fc1f90ae7'],
});
```

### `Sessions Commands`

#### List session commands

List slash commands available to the session runtime.

| Direction | Type |
| --- | --- |
| Response | [`CommandListResponse`](./src/resources/sessions/commands.ts) |

```ts
const command = await client.sessions.commands.list('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### `Sessions Shares`

#### List shares

List the people, teams and organization this is shared with. Requires Write on it.

| Direction | Type |
| --- | --- |
| Request | [`ShareListParams`](./src/resources/sessions/shares.ts) |
| Response | [`ShareListResponse`](./src/resources/sessions/shares.ts) |

```ts
const share = await client.sessions.shares.list('sessionId', {
  limit: 50,
});
```

#### Share

Share with a person, a team or the whole organization. Each member then acts only as far as their role allows. Requires Write on it.

| Direction | Type |
| --- | --- |
| Request | [`ShareCreateParams`](./src/resources/sessions/shares.ts) |
| Response | [`ShareCreateResponse`](./src/resources/sessions/shares.ts) |

```ts
const share = await client.sessions.shares.create('sessionId', {
  type: 'user',
  id: 'x',
});
```

#### Remove a share

Stop sharing with one person, team or the organization. Requires Write on it.

| Direction | Type |
| --- | --- |
| Request | [`ShareDeleteParams`](./src/resources/sessions/shares.ts) |
| Response | [`ShareDeleteResponse`](./src/resources/sessions/shares.ts) |

```ts
const share = await client.sessions.shares.delete('shareId', {
  sessionId: 'sessionId',
});
```

## `Projects`

### Update project defaults

Choose the default project and sandbox size for the organization.

| Direction | Type |
| --- | --- |
| Request | [`ProjectUpdateDefaultsParams`](./src/resources/projects/projects.ts) |
| Response | [`ProjectUpdateDefaultsResponse`](./src/resources/projects/projects.ts) |

```ts
const project = await client.projects.updateDefaults({
  projectId: 'x',
});
```

### Retrieve project defaults

Get the default sandbox size and the largest size the plan allows.

| Direction | Type |
| --- | --- |
| Response | [`ProjectRetrieveDefaultsResponse`](./src/resources/projects/projects.ts) |

```ts
const project = await client.projects.retrieveDefaults();
```

### List projects

List projects in the authenticated organization.

| Direction | Type |
| --- | --- |
| Request | [`ProjectListParams`](./src/resources/projects/projects.ts) |
| Response | [`ProjectListResponse`](./src/resources/projects/projects.ts) |

```ts
const project = await client.projects.list({
  limit: 50,
});
```

### Create a project

Create a reusable project environment.

| Direction | Type |
| --- | --- |
| Request | [`ProjectCreateParams`](./src/resources/projects/projects.ts) |
| Response | [`ProjectCreateResponse`](./src/resources/projects/projects.ts) |

```ts
const project = await client.projects.create({
  name: 'x',
});
```

### Retrieve a project

Retrieve project configuration. Use the project subresources to list snapshots, builds, schedules, and environment variables.

| Direction | Type |
| --- | --- |
| Response | [`ProjectRetrieveResponse`](./src/resources/projects/projects.ts) |

```ts
const project = await client.projects.retrieve('projectId');
```

### Update a project

Update project repositories, setup script, agent instructions, environment variables, VM sizes and defaults; enable or pause scheduled builds or the warm pool; rename or customize its appearance.

| Direction | Type |
| --- | --- |
| Request | [`ProjectUpdateParams`](./src/resources/projects/projects.ts) |
| Response | [`ProjectUpdateResponse`](./src/resources/projects/projects.ts) |

```ts
const project = await client.projects.update('projectId', {});
```

### Delete a project

Archive a project, remove its default VM-size assignments, and disable its build schedule. This does not permanently delete the project record.

| Direction | Type |
| --- | --- |
| Response | [`ProjectDeleteResponse`](./src/resources/projects/projects.ts) |

```ts
const project = await client.projects.delete('projectId');
```

### Duplicate a project

Create a new project with the same configuration, environment variables, and schedule as an existing project. Snapshots are not copied.

| Direction | Type |
| --- | --- |
| Response | [`ProjectDuplicateResponse`](./src/resources/projects/projects.ts) |

```ts
const project = await client.projects.duplicate('projectId');
```

### `Projects EnvironmentVariables`

#### List project environment variables

List environment-variable names without exposing values.

| Direction | Type |
| --- | --- |
| Response | [`EnvironmentVariableListResponse`](./src/resources/projects/environment-variables.ts) |

```ts
const environmentVariable = await client.projects.environmentVariables.list('projectId');
```

#### Create project environment variables

Create one or more encrypted project environment variables.

| Direction | Type |
| --- | --- |
| Request | [`EnvironmentVariableCreateParams`](./src/resources/projects/environment-variables.ts) |
| Response | [`EnvironmentVariableCreateResponse`](./src/resources/projects/environment-variables.ts) |

```ts
const environmentVariable = await client.projects.environmentVariables.create('projectId', {
  secrets: [
    {
      key: '',
      value: 'x',
    },
  ],
});
```

#### Delete a project environment variable

Delete one encrypted project environment variable.

| Direction | Type |
| --- | --- |
| Request | [`EnvironmentVariableDeleteParams`](./src/resources/projects/environment-variables.ts) |
| Response | [`EnvironmentVariableDeleteResponse`](./src/resources/projects/environment-variables.ts) |

```ts
const environmentVariable = await client.projects.environmentVariables.delete('key', {
  projectId: 'projectId',
});
```

### `Projects Snapshots`

#### List project snapshots

List recent VM snapshots built for a project.

| Direction | Type |
| --- | --- |
| Request | [`SnapshotListParams`](./src/resources/projects/snapshots.ts) |
| Response | [`SnapshotListResponse`](./src/resources/projects/snapshots.ts) |

```ts
const snapshot = await client.projects.snapshots.list('projectId', {
  limit: 50,
});
```

#### Retrieve a project snapshot

Retrieve one project snapshot.

| Direction | Type |
| --- | --- |
| Request | [`SnapshotRetrieveParams`](./src/resources/projects/snapshots.ts) |
| Response | [`SnapshotRetrieveResponse`](./src/resources/projects/snapshots.ts) |

```ts
const snapshot = await client.projects.snapshots.retrieve('snapshotId', {
  projectId: 'projectId',
});
```

#### Update a project snapshot

Rename a snapshot or choose whether it is pinned.

| Direction | Type |
| --- | --- |
| Request | [`SnapshotUpdateParams`](./src/resources/projects/snapshots.ts) |
| Response | [`SnapshotUpdateResponse`](./src/resources/projects/snapshots.ts) |

```ts
const snapshot = await client.projects.snapshots.update('snapshotId', {
  projectId: 'projectId',
});
```

#### Delete a project snapshot

Delete a project snapshot.

| Direction | Type |
| --- | --- |
| Request | [`SnapshotDeleteParams`](./src/resources/projects/snapshots.ts) |
| Response | [`SnapshotDeleteResponse`](./src/resources/projects/snapshots.ts) |

```ts
const snapshot = await client.projects.snapshots.delete('snapshotId', {
  projectId: 'projectId',
});
```

### `Projects Builds`

#### List project builds

List recent queued, running, and failed project builds.

| Direction | Type |
| --- | --- |
| Request | [`BuildListParams`](./src/resources/projects/builds.ts) |
| Response | [`BuildListResponse`](./src/resources/projects/builds.ts) |

```ts
const build = await client.projects.builds.list('projectId', {
  limit: 50,
});
```

#### Create a project build

Build selected project sizes or rebuild one snapshot.

| Direction | Type |
| --- | --- |
| Request | [`BuildCreateParams`](./src/resources/projects/builds.ts) |
| Response | [`BuildCreateResponse`](./src/resources/projects/builds.ts) |

```ts
const build = await client.projects.builds.create('projectId');
```

#### Retrieve a project build

Retrieve project build status.

| Direction | Type |
| --- | --- |
| Request | [`BuildRetrieveParams`](./src/resources/projects/builds.ts) |
| Response | [`BuildRetrieveResponse`](./src/resources/projects/builds.ts) |

```ts
const build = await client.projects.builds.retrieve('buildId', {
  projectId: 'projectId',
});
```

#### Cancel a project build

Cancel an active queued or running project build.

| Direction | Type |
| --- | --- |
| Request | [`BuildCancelParams`](./src/resources/projects/builds.ts) |
| Response | [`BuildCancelResponse`](./src/resources/projects/builds.ts) |

```ts
const build = await client.projects.builds.cancel('buildId', {
  projectId: 'projectId',
});
```

### `Projects Schedules`

#### List project schedules

List schedules linked to a project.

| Direction | Type |
| --- | --- |
| Request | [`ScheduleListParams`](./src/resources/projects/schedules.ts) |
| Response | [`ScheduleListResponse`](./src/resources/projects/schedules.ts) |

```ts
const schedule = await client.projects.schedules.list('projectId', {
  limit: 50,
});
```

#### Create a project schedule

Create a recurring project build schedule.

| Direction | Type |
| --- | --- |
| Request | [`ScheduleCreateParams`](./src/resources/projects/schedules.ts) |
| Response | [`ScheduleCreateResponse`](./src/resources/projects/schedules.ts) |

```ts
const schedule = await client.projects.schedules.create('projectId', {
  cron: 'x',
});
```

#### Retrieve a project schedule

Retrieve one project build schedule.

| Direction | Type |
| --- | --- |
| Request | [`ScheduleRetrieveParams`](./src/resources/projects/schedules.ts) |
| Response | [`ScheduleRetrieveResponse`](./src/resources/projects/schedules.ts) |

```ts
const schedule = await client.projects.schedules.retrieve('scheduleId', {
  projectId: 'projectId',
});
```

#### Update a project schedule

Update timing or enabled state for a project schedule.

| Direction | Type |
| --- | --- |
| Request | [`ScheduleUpdateParams`](./src/resources/projects/schedules.ts) |
| Response | [`ScheduleUpdateResponse`](./src/resources/projects/schedules.ts) |

```ts
const schedule = await client.projects.schedules.update('scheduleId', {
  projectId: 'projectId',
});
```

#### Delete a project schedule

Disable a project build schedule.

| Direction | Type |
| --- | --- |
| Request | [`ScheduleDeleteParams`](./src/resources/projects/schedules.ts) |
| Response | [`ScheduleDeleteResponse`](./src/resources/projects/schedules.ts) |

```ts
const schedule = await client.projects.schedules.delete('scheduleId', {
  projectId: 'projectId',
});
```

### `Projects Shares`

#### List shares

List the people, teams and organization this is shared with. Requires Write on it.

| Direction | Type |
| --- | --- |
| Request | [`ShareListParams`](./src/resources/projects/shares.ts) |
| Response | [`ShareListResponse`](./src/resources/projects/shares.ts) |

```ts
const share = await client.projects.shares.list('projectId', {
  limit: 50,
});
```

#### Share

Share with a person, a team or the whole organization. Each member then acts only as far as their role allows. Requires Write on it.

| Direction | Type |
| --- | --- |
| Request | [`ShareCreateParams`](./src/resources/projects/shares.ts) |
| Response | [`ShareCreateResponse`](./src/resources/projects/shares.ts) |

```ts
const share = await client.projects.shares.create('projectId', {
  type: 'user',
  id: 'x',
});
```

#### Remove a share

Stop sharing with one person, team or the organization. Requires Write on it.

| Direction | Type |
| --- | --- |
| Request | [`ShareDeleteParams`](./src/resources/projects/shares.ts) |
| Response | [`ShareDeleteResponse`](./src/resources/projects/shares.ts) |

```ts
const share = await client.projects.shares.delete('shareId', {
  projectId: 'projectId',
});
```

## `Pins`

### List pins

List your pinned resources in pin order.

| Direction | Type |
| --- | --- |
| Request | [`PinListParams`](./src/resources/pins.ts) |
| Response | [`PinListResponse`](./src/resources/pins.ts) |

```ts
const pin = await client.pins.list({
  limit: 50,
});
```

### Create a pin

Pin a session, pull request, or project you have permission to access, or one of your folders.

| Direction | Type |
| --- | --- |
| Request | [`PinCreateParams`](./src/resources/pins.ts) |
| Response | [`PinCreateResponse`](./src/resources/pins.ts) |

```ts
const pin = await client.pins.create({
  type: 'session',
  id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
});
```

### Update a pin

Reorder a pinned session, pull request, project, or folder before or after another pin for the authenticated user. Use createPin to pin a resource and deletePin to unpin it.

| Direction | Type |
| --- | --- |
| Request | [`PinUpdateParams`](./src/resources/pins.ts) |
| Response | [`PinUpdateResponse`](./src/resources/pins.ts) |

```ts
const pin = await client.pins.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  resourceType: 'session',
  placement: {
    target: {
      type: 'session',
      id: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
    },
    position: 'before',
  },
});
```

### Delete a pin

Unpin a session, pull request, project, or folder for the authenticated user without deleting or archiving the resource.

| Direction | Type |
| --- | --- |
| Request | [`PinDeleteParams`](./src/resources/pins.ts) |
| Response | [`PinDeleteResponse`](./src/resources/pins.ts) |

```ts
const pin = await client.pins.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  resourceType: 'session',
});
```

## `PullRequests`

### List pull requests

List pull requests for the authenticated organization with cursor pagination.

| Direction | Type |
| --- | --- |
| Request | [`PullRequestListParams`](./src/resources/pull-requests.ts) |
| Response | [`PullRequestListResponse`](./src/resources/pull-requests.ts) |

```ts
const pullRequest = await client.pullRequests.list({
  limit: 50,
});
```

### Retrieve a pull request

Retrieve a pull request for the authenticated organization.

| Direction | Type |
| --- | --- |
| Response | [`PullRequestRetrieveResponse`](./src/resources/pull-requests.ts) |

```ts
const pullRequest = await client.pullRequests.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

## `Automations`

### List automations

List automations available in your organization, with optional search, status, integration, and author filters.

| Direction | Type |
| --- | --- |
| Request | [`AutomationListParams`](./src/resources/automations/automations.ts) |
| Response | [`AutomationListResponse`](./src/resources/automations/automations.ts) |

```ts
const automation = await client.automations.list({
  limit: 50,
});
```

### Create an automation

Create an automation from instructions, a template, or another automation. sourceAgentId cannot be combined with other fields. Template creation accepts only templateName, name, and triggers; creation from scratch requires name.

| Direction | Type |
| --- | --- |
| Request | [`AutomationCreateParams`](./src/resources/automations/automations.ts) |
| Response | [`AutomationCreateResponse`](./src/resources/automations/automations.ts) |

```ts
const automation = await client.automations.create({});
```

### Retrieve an automation

Retrieve an automation and its configuration, repository associations, and run summary.

| Direction | Type |
| --- | --- |
| Response | [`AutomationRetrieveResponse`](./src/resources/automations/automations.ts) |

```ts
const automation = await client.automations.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### Update an automation

Update automation instructions, model, workspace, repositories, or persistent state; enable or pause the automation; archive or restore it. enabled and archived also control its schedules and triggers. Supply expectedUpdatedAt to reject concurrent changes.

| Direction | Type |
| --- | --- |
| Request | [`AutomationUpdateParams`](./src/resources/automations/automations.ts) |
| Response | [`AutomationUpdateResponse`](./src/resources/automations/automations.ts) |

```ts
const automation = await client.automations.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {});
```

### Delete an automation

Archive an automation and disable its scheduled and triggered jobs without permanently deleting it. Restore with updateAutomation and archived=false.

| Direction | Type |
| --- | --- |
| Response | [`AutomationDeleteResponse`](./src/resources/automations/automations.ts) |

```ts
const automation = await client.automations.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### `Automations Templates`

#### List automation templates

List reusable automation templates and their configuration requirements.

| Direction | Type |
| --- | --- |
| Request | [`TemplateListParams`](./src/resources/automations/templates.ts) |
| Response | [`TemplateListResponse`](./src/resources/automations/templates.ts) |

```ts
const template = await client.automations.templates.list({
  limit: 50,
});
```

#### Retrieve an automation template

Retrieve a reusable automation template by name, including its instructions and required parameters.

| Direction | Type |
| --- | --- |
| Response | [`TemplateRetrieveResponse`](./src/resources/automations/templates.ts) |

```ts
const template = await client.automations.templates.retrieve('templateName');
```

### `Automations Schedules`

#### List automation schedules

List the schedules configured for an automation.

| Direction | Type |
| --- | --- |
| Request | [`ScheduleListParams`](./src/resources/automations/schedules.ts) |
| Response | [`ScheduleListResponse`](./src/resources/automations/schedules.ts) |

```ts
const schedule = await client.automations.schedules.list('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  limit: 50,
});
```

#### Create an automation schedule

Create a recurring schedule that starts automation runs using a cron expression.

| Direction | Type |
| --- | --- |
| Request | [`ScheduleCreateParams`](./src/resources/automations/schedules.ts) |
| Response | [`ScheduleCreateResponse`](./src/resources/automations/schedules.ts) |

```ts
const schedule = await client.automations.schedules.create('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  cron: 'x',
});
```

#### Retrieve an automation schedule

Retrieve an automation schedule, including its enabled state and next execution time.

| Direction | Type |
| --- | --- |
| Request | [`ScheduleRetrieveParams`](./src/resources/automations/schedules.ts) |
| Response | [`ScheduleRetrieveResponse`](./src/resources/automations/schedules.ts) |

```ts
const schedule = await client.automations.schedules.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  agentId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
});
```

#### Update an automation schedule

Change an automation schedule cron expression. Use updateAutomation with enabled to enable or pause the automation and its schedules.

| Direction | Type |
| --- | --- |
| Request | [`ScheduleUpdateParams`](./src/resources/automations/schedules.ts) |
| Response | [`ScheduleUpdateResponse`](./src/resources/automations/schedules.ts) |

```ts
const schedule = await client.automations.schedules.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  agentId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
  cron: 'x',
});
```

#### Delete an automation schedule

Delete a recurring automation schedule.

| Direction | Type |
| --- | --- |
| Request | [`ScheduleDeleteParams`](./src/resources/automations/schedules.ts) |
| Response | [`ScheduleDeleteResponse`](./src/resources/automations/schedules.ts) |

```ts
const schedule = await client.automations.schedules.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  agentId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
});
```

### `Automations Triggers`

#### List automation triggers

List the integration events configured to start runs of an automation.

| Direction | Type |
| --- | --- |
| Request | [`TriggerListParams`](./src/resources/automations/triggers.ts) |
| Response | [`TriggerListResponse`](./src/resources/automations/triggers.ts) |

```ts
const trigger = await client.automations.triggers.list('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  limit: 50,
});
```

#### Create an automation trigger

Configure an integration event to start automation runs. Available filters depend on the integration and event name.

| Direction | Type |
| --- | --- |
| Request | [`TriggerCreateParams`](./src/resources/automations/triggers.ts) |
| Response | [`TriggerCreateResponse`](./src/resources/automations/triggers.ts) |

```ts
const trigger = await client.automations.triggers.create('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  name: 'x',
});
```

#### Retrieve an automation trigger

Retrieve an automation trigger and its integration event filters.

| Direction | Type |
| --- | --- |
| Request | [`TriggerRetrieveParams`](./src/resources/automations/triggers.ts) |
| Response | [`TriggerRetrieveResponse`](./src/resources/automations/triggers.ts) |

```ts
const trigger = await client.automations.triggers.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  agentId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
});
```

#### Update an automation trigger

Change an automation trigger event, integration, or filters. Use updateAutomation with enabled to enable or pause the automation and its triggers.

| Direction | Type |
| --- | --- |
| Request | [`TriggerUpdateParams`](./src/resources/automations/triggers.ts) |
| Response | [`TriggerUpdateResponse`](./src/resources/automations/triggers.ts) |

```ts
const trigger = await client.automations.triggers.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  agentId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
  name: 'x',
});
```

#### Delete an automation trigger

Delete an integration event trigger for an automation.

| Direction | Type |
| --- | --- |
| Request | [`TriggerDeleteParams`](./src/resources/automations/triggers.ts) |
| Response | [`TriggerDeleteResponse`](./src/resources/automations/triggers.ts) |

```ts
const trigger = await client.automations.triggers.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  agentId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
});
```

### `Automations Runs`

#### List automation runs

List executions of an automation, including status, linked session, measured duration, and failure summary.

| Direction | Type |
| --- | --- |
| Request | [`RunListParams`](./src/resources/automations/runs.ts) |
| Response | [`RunListResponse`](./src/resources/automations/runs.ts) |

```ts
const run = await client.automations.runs.list('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  limit: 50,
});
```

#### Create an automation run

Queue an automation run. The entire JSON object body is passed to the automation as event input; no eventPayload wrapper is needed. Omit the body to run without event input. The response confirms queuing, not completed execution, and includes the run ID to poll for its status and session.

| Direction | Type |
| --- | --- |
| Request | [`RunCreateParams`](./src/resources/automations/runs.ts) |
| Response | [`RunCreateResponse`](./src/resources/automations/runs.ts) |

```ts
const run = await client.automations.runs.create('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

#### Retrieve an automation run

Retrieve the status, linked session, measured duration, and failure summary of an automation run.

| Direction | Type |
| --- | --- |
| Request | [`RunRetrieveParams`](./src/resources/automations/runs.ts) |
| Response | [`RunRetrieveResponse`](./src/resources/automations/runs.ts) |

```ts
const run = await client.automations.runs.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  agentId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
});
```

### `Automations ContentRevisions`

#### List automation instruction revisions

List saved revisions of an automation’s instruction JSON document, newest first. Revisions do not include other automation configuration. Author details are redacted from public API responses.

| Direction | Type |
| --- | --- |
| Request | [`ContentRevisionListParams`](./src/resources/automations/content-revisions.ts) |
| Response | [`ContentRevisionListResponse`](./src/resources/automations/content-revisions.ts) |

```ts
const contentRevision = await client.automations.contentRevisions.list(
  '7c9e6679-7425-40de-944b-e07fc1f90ae7',
  {
    limit: 50,
  },
);
```

#### Retrieve an automation instruction revision

Retrieve the instruction JSON document saved in one revision. Other automation configuration is not included. Author details are redacted from public API responses.

| Direction | Type |
| --- | --- |
| Request | [`ContentRevisionRetrieveParams`](./src/resources/automations/content-revisions.ts) |
| Response | [`ContentRevisionRetrieveResponse`](./src/resources/automations/content-revisions.ts) |

```ts
const contentRevision = await client.automations.contentRevisions.retrieve(1, {
  agentId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
});
```

#### Restore automation instructions

Restore a saved instruction JSON document and its mentioned integrations, without reverting other automation configuration. A changed document creates a new revision attributed to the caller. Supply the automation’s current contentVersion as expectedContentVersion; a concurrent instruction change returns 409.

| Direction | Type |
| --- | --- |
| Request | [`ContentRevisionRestoreParams`](./src/resources/automations/content-revisions.ts) |
| Response | [`ContentRevisionRestoreResponse`](./src/resources/automations/content-revisions.ts) |

```ts
const contentRevision = await client.automations.contentRevisions.restore(1, {
  agentId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
  expectedContentVersion: 1,
});
```

### `Automations Shares`

#### List shares

List the people, teams and organization this is shared with. Requires Write on it.

| Direction | Type |
| --- | --- |
| Request | [`ShareListParams`](./src/resources/automations/shares.ts) |
| Response | [`ShareListResponse`](./src/resources/automations/shares.ts) |

```ts
const share = await client.automations.shares.list('agentId', {
  limit: 50,
});
```

#### Share

Share with a person, a team or the whole organization. Each member then acts only as far as their role allows. Requires Write on it.

| Direction | Type |
| --- | --- |
| Request | [`ShareCreateParams`](./src/resources/automations/shares.ts) |
| Response | [`ShareCreateResponse`](./src/resources/automations/shares.ts) |

```ts
const share = await client.automations.shares.create('agentId', {
  type: 'user',
  id: 'x',
});
```

#### Remove a share

Stop sharing with one person, team or the organization. Requires Write on it.

| Direction | Type |
| --- | --- |
| Request | [`ShareDeleteParams`](./src/resources/automations/shares.ts) |
| Response | [`ShareDeleteResponse`](./src/resources/automations/shares.ts) |

```ts
const share = await client.automations.shares.delete('shareId', {
  agentId: 'agentId',
});
```

## `Repositories`

### List repositories

List repositories in the authenticated organization. Defaults to enabled repositories.

| Direction | Type |
| --- | --- |
| Request | [`RepositoryListParams`](./src/resources/repositories.ts) |
| Response | [`RepositoryListResponse`](./src/resources/repositories.ts) |

```ts
const repository = await client.repositories.list({
  limit: 50,
  order: 'desc',
  sort: 'pullRequests',
});
```

### Retrieve a repository

Retrieve a repository in the authenticated organization.

| Direction | Type |
| --- | --- |
| Response | [`RepositoryRetrieveResponse`](./src/resources/repositories.ts) |

```ts
const repository = await client.repositories.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### Update a repository

Update repository configuration or enable or disable it.

| Direction | Type |
| --- | --- |
| Request | [`RepositoryUpdateParams`](./src/resources/repositories.ts) |
| Response | [`RepositoryUpdateResponse`](./src/resources/repositories.ts) |

```ts
const repository = await client.repositories.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {});
```

## `Integrations`

### List integrations

List integrations visible to the current organization or authenticated admin.

| Direction | Type |
| --- | --- |
| Request | [`IntegrationListParams`](./src/resources/integrations/integrations.ts) |
| Response | [`IntegrationListResponse`](./src/resources/integrations/integrations.ts) |

```ts
const integration = await client.integrations.list({
  limit: 50,
  includeTotal: false,
});
```

### Create an integration

Connect AWS, BigQuery, GitLab, PostgreSQL, Snyk, OpenConnect VPN, or Tailscale using provider credentials. For browser-authorized providers, use listIntegrationProviders and authorizeIntegration instead.

| Direction | Type |
| --- | --- |
| Request | [`IntegrationCreateParams`](./src/resources/integrations/integrations.ts) |
| Response | [`IntegrationCreateResponse`](./src/resources/integrations/integrations.ts) |

```ts
const integration = await client.integrations.create({
  environment: 'x',
  roleArn: 'x',
  type: 'aws',
});
```

### Retrieve an integration

Retrieve an integration and its configuration.

| Direction | Type |
| --- | --- |
| Response | [`IntegrationRetrieveResponse`](./src/resources/integrations/integrations.ts) |

```ts
const integration = await client.integrations.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### Update an integration

Update integration settings such as the default repository, Slack channel restrictions, automatic solving, or Sentry environments; replace AWS or PostgreSQL configuration; rotate GitLab service account access tokens; set or remove Atlassian service-account credentials.

| Direction | Type |
| --- | --- |
| Request | [`IntegrationUpdateParams`](./src/resources/integrations/integrations.ts) |
| Response | [`IntegrationUpdateResponse`](./src/resources/integrations/integrations.ts) |

```ts
const integration = await client.integrations.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  settings: {},
});
```

### Delete an integration

Uninstall an integration from its provider when supported, then delete it from Tembo.

| Direction | Type |
| --- | --- |
| Response | [`IntegrationDeleteResponse`](./src/resources/integrations/integrations.ts) |

```ts
const integration = await client.integrations.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### Authorize an integration

Return the provider authorization URL for an integration.

| Direction | Type |
| --- | --- |
| Request | [`IntegrationAuthorizeParams`](./src/resources/integrations/integrations.ts) |
| Response | [`IntegrationAuthorizeResponse`](./src/resources/integrations/integrations.ts) |

```ts
const integration = await client.integrations.authorize('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### Test an integration

Test the saved provider connection.

| Direction | Type |
| --- | --- |
| Response | [`IntegrationTestResponse`](./src/resources/integrations/integrations.ts) |

```ts
const integration = await client.integrations.test('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### Sync an integration

Queue or immediately perform an integration sync.

| Direction | Type |
| --- | --- |
| Request | [`IntegrationSyncParams`](./src/resources/integrations/integrations.ts) |
| Response | [`IntegrationSyncResponse`](./src/resources/integrations/integrations.ts) |

```ts
const integration = await client.integrations.sync('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### Sync eligible integrations

Queue integration and pull-request sync jobs for integrations with enabled repositories.

| Direction | Type |
| --- | --- |
| Request | [`IntegrationSyncAllParams`](./src/resources/integrations/integrations.ts) |
| Response | [`IntegrationSyncAllResponse`](./src/resources/integrations/integrations.ts) |

```ts
const integration = await client.integrations.syncAll();
```

### Retrieve integration sync status

Count active sync jobs for an integration or eligible integrations.

| Direction | Type |
| --- | --- |
| Request | [`IntegrationRetrieveSyncStatusParams`](./src/resources/integrations/integrations.ts) |
| Response | [`IntegrationRetrieveSyncStatusResponse`](./src/resources/integrations/integrations.ts) |

```ts
const integration = await client.integrations.retrieveSyncStatus();
```

### Retrieve an integration rate limit

Retrieve the GitHub installation rate-limit state.

| Direction | Type |
| --- | --- |
| Response | [`IntegrationRetrieveRateLimitResponse`](./src/resources/integrations/integrations.ts) |

```ts
const integration = await client.integrations.retrieveRateLimit('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### List Sentry environments

List environments visible to a Sentry integration.

| Direction | Type |
| --- | --- |
| Request | [`IntegrationListSentryEnvironmentsParams`](./src/resources/integrations/integrations.ts) |
| Response | [`IntegrationListSentryEnvironmentsResponse`](./src/resources/integrations/integrations.ts) |

```ts
const integration = await client.integrations.listSentryEnvironments('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  limit: 50,
});
```

### List Slack channels

List channels visible to a Slack integration.

| Direction | Type |
| --- | --- |
| Request | [`IntegrationListSlackChannelsParams`](./src/resources/integrations/integrations.ts) |
| Response | [`IntegrationListSlackChannelsResponse`](./src/resources/integrations/integrations.ts) |

```ts
const integration = await client.integrations.listSlackChannels('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  limit: 50,
});
```

### `Integrations Providers`

#### List integration providers

List providers available to the current organization.

| Direction | Type |
| --- | --- |
| Request | [`ProviderListParams`](./src/resources/integrations/providers.ts) |
| Response | [`ProviderListResponse`](./src/resources/integrations/providers.ts) |

```ts
const provider = await client.integrations.providers.list({
  limit: 50,
});
```

#### Discover Snyk organizations

Validate Snyk service-account credentials and list accessible organizations.

| Direction | Type |
| --- | --- |
| Request | [`ProviderDiscoverSnykOrganizationsParams`](./src/resources/integrations/providers.ts) |
| Response | [`ProviderDiscoverSnykOrganizationsResponse`](./src/resources/integrations/providers.ts) |

```ts
const provider = await client.integrations.providers.discoverSnykOrganizations({
  clientId: 'x',
  clientSecret: 'x',
  limit: 50,
});
```

### `Integrations Triggers`

#### List integration triggers

List visible automation triggers grouped by provider.

| Direction | Type |
| --- | --- |
| Request | [`TriggerListParams`](./src/resources/integrations/triggers.ts) |
| Response | [`TriggerListResponse`](./src/resources/integrations/triggers.ts) |

```ts
const trigger = await client.integrations.triggers.list({
  limit: 50,
});
```

#### Retrieve an integration trigger

Retrieve a trigger definition and its default filter values for an integration in the current organization.

| Direction | Type |
| --- | --- |
| Request | [`TriggerRetrieveParams`](./src/resources/integrations/triggers.ts) |
| Response | [`TriggerRetrieveResponse`](./src/resources/integrations/triggers.ts) |

```ts
const trigger = await client.integrations.triggers.retrieve('triggerName', {
  integrationId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
});
```

#### List integration trigger filter options

List one cursor-page of selectable values for an integration trigger filter field, with optional search.

| Direction | Type |
| --- | --- |
| Request | [`TriggerListFilterOptionsParams`](./src/resources/integrations/triggers.ts) |
| Response | [`TriggerListFilterOptionsResponse`](./src/resources/integrations/triggers.ts) |

```ts
const trigger = await client.integrations.triggers.listFilterOptions('field', {
  integrationId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
  triggerName: 'triggerName',
  limit: 50,
});
```

### `Integrations Shares`

#### List shares

List the people, teams and organization this is shared with. Requires Write on it.

| Direction | Type |
| --- | --- |
| Request | [`ShareListParams`](./src/resources/integrations/shares.ts) |
| Response | [`ShareListResponse`](./src/resources/integrations/shares.ts) |

```ts
const share = await client.integrations.shares.list('integrationId', {
  limit: 50,
});
```

#### Share

Share with a person, a team or the whole organization. Each member then acts only as far as their role allows. Requires Write on it.

| Direction | Type |
| --- | --- |
| Request | [`ShareCreateParams`](./src/resources/integrations/shares.ts) |
| Response | [`ShareCreateResponse`](./src/resources/integrations/shares.ts) |

```ts
const share = await client.integrations.shares.create('integrationId', {
  type: 'user',
  id: 'x',
});
```

#### Remove a share

Stop sharing with one person, team or the organization. Requires Write on it.

| Direction | Type |
| --- | --- |
| Request | [`ShareDeleteParams`](./src/resources/integrations/shares.ts) |
| Response | [`ShareDeleteResponse`](./src/resources/integrations/shares.ts) |

```ts
const share = await client.integrations.shares.delete('shareId', {
  integrationId: 'integrationId',
});
```

## `Billing`

### Retrieve billing

Retrieve billing and credit information for the organization.

| Direction | Type |
| --- | --- |
| Response | [`BillingRetrieveResponse`](./src/resources/billing.ts) |

```ts
const billing = await client.billing.retrieve();
```

### List billing usage

List session usage by default, or include warm pool compute with the type filter. Uses cursor pagination.

| Direction | Type |
| --- | --- |
| Request | [`BillingListUsageParams`](./src/resources/billing.ts) |
| Response | [`BillingListUsageResponse`](./src/resources/billing.ts) |

```ts
const billing = await client.billing.listUsage({
  limit: 50,
});
```

## `Budgets`

### List budgets

List budgets. Budgets count metered usage within each UTC calendar month, from the first day at 00:00 UTC inclusive to the next month start exclusive. Unused allowance does not roll over. Recorded usage blocks further work at usage checks; concurrent or in-flight work can exceed the budget.

| Direction | Type |
| --- | --- |
| Response | [`BudgetListResponse`](./src/resources/budgets.ts) |

```ts
const budget = await client.budgets.list();
```

### Create a budget

Create a budget. Budgets count metered usage within each UTC calendar month, from the first day at 00:00 UTC inclusive to the next month start exclusive. Unused allowance does not roll over. Recorded usage blocks further work at usage checks; concurrent or in-flight work can exceed the budget.

| Direction | Type |
| --- | --- |
| Request | [`BudgetCreateParams`](./src/resources/budgets.ts) |
| Response | [`BudgetCreateResponse`](./src/resources/budgets.ts) |

```ts
const budget = await client.budgets.create({
  target: {
    scope: 'workspace',
  },
  amount: 0,
});
```

### Read a budget with current usage

Read a budget with current usage. Budgets count metered usage within each UTC calendar month, from the first day at 00:00 UTC inclusive to the next month start exclusive. Unused allowance does not roll over. Recorded usage blocks further work at usage checks; concurrent or in-flight work can exceed the budget.

| Direction | Type |
| --- | --- |
| Response | [`BudgetRetrieveResponse`](./src/resources/budgets.ts) |

```ts
const budget = await client.budgets.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### Update a budget

Update a budget. Budgets count metered usage within each UTC calendar month, from the first day at 00:00 UTC inclusive to the next month start exclusive. Unused allowance does not roll over. Recorded usage blocks further work at usage checks; concurrent or in-flight work can exceed the budget.

| Direction | Type |
| --- | --- |
| Request | [`BudgetUpdateParams`](./src/resources/budgets.ts) |
| Response | [`BudgetUpdateResponse`](./src/resources/budgets.ts) |

```ts
const budget = await client.budgets.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  amount: 0,
});
```

### Delete a budget

Delete a budget. Budgets count metered usage within each UTC calendar month, from the first day at 00:00 UTC inclusive to the next month start exclusive. Unused allowance does not roll over. Recorded usage blocks further work at usage checks; concurrent or in-flight work can exceed the budget.

| Direction | Type |
| --- | --- |
| Response | [`BudgetDeleteResponse`](./src/resources/budgets.ts) |

```ts
const budget = await client.budgets.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

## `Folders`

### List folders

List the sidebar folders you use to organize sessions. Use listSessions with folderId to list the sessions in a folder.

| Direction | Type |
| --- | --- |
| Response | [`FolderListResponse`](./src/resources/folders.ts) |

```ts
const folder = await client.folders.list();
```

### Create a folder

Create a sidebar folder for organizing sessions. New folders go first in your folder list; use createPin to pin one.

| Direction | Type |
| --- | --- |
| Request | [`FolderCreateParams`](./src/resources/folders.ts) |
| Response | [`FolderCreateResponse`](./src/resources/folders.ts) |

```ts
const folder = await client.folders.create({
  name: 'x',
});
```

### Update a folder

Rename one of your sidebar folders, change its icon color, move it in your folder list, or add, reorder, or remove its sessions. Use updatePin to move a pinned folder among your pins.

| Direction | Type |
| --- | --- |
| Request | [`FolderUpdateParams`](./src/resources/folders.ts) |
| Response | [`FolderUpdateResponse`](./src/resources/folders.ts) |

```ts
const folder = await client.folders.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {});
```

### Delete a folder

Delete one of your sidebar folders. Its sessions are kept and return to your recent sessions.

| Direction | Type |
| --- | --- |
| Response | [`FolderDeleteResponse`](./src/resources/folders.ts) |

```ts
const folder = await client.folders.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

## `Live`

### Authorize a live connection

Issue a 30-second WebSocket ticket for one live connection that multiplexes resource subscriptions.

| Direction | Type |
| --- | --- |
| Response | [`LiveAuthorizeResponse`](./src/resources/live/live.ts) |

```ts
const live = await client.live.authorize();
```

### Live resource subscriptions

Native WebSocket. Send `{ op: "subscribe", id, resource, input }`, `{ op: "unsubscribe", id }`, or `{ op: "ping" }`; receive `{ id, type: "ready" | "event" | "error" }` or `{ type: "pong" }`.

| Direction | Type |
| --- | --- |
| Request | [`LiveConnectParams`](./src/resources/live/live.ts) |

```ts
const connection = client.live.connect({
  ticket: 'ticket',
});

try {
  for await (const message of connection) {
    console.log(message);
  }
} finally {
  connection.close();
}
```

## `Bots`

### List Bots

List the Bots the caller owns or that are shared with them, newest first.

| Direction | Type |
| --- | --- |
| Request | [`BotListParams`](./src/resources/bots/bots.ts) |
| Response | [`BotListResponse`](./src/resources/bots/bots.ts) |

```ts
const bot = await client.bots.list({
  limit: 50,
});
```

### Create a Bot

Create a Bot: a long-lived agent with a name and standing instructions that can be messaged. The caller becomes its owner, and it is private to them unless `share` names others. It needs the `bot:write` permission. `projectId` is optional: with an active project in this workspace, the sessions the Bot starts use its environment and repositories; without one, they start without a project unless the Bot names one. `model` defaults to claude-opus-5-6 with the model's default effort and fast mode off. With `templateId`, the Bot starts from that template: its name, instructions, look and model settings fill in whatever the request leaves out, and a template model the workspace lacks falls back to the default.

| Direction | Type |
| --- | --- |
| Request | [`BotCreateParams`](./src/resources/bots/bots.ts) |
| Response | [`BotCreateResponse`](./src/resources/bots/bots.ts) |

```ts
const bot = await client.bots.create({ name: 'My Bot' });
```

### Retrieve a Bot

Retrieve a Bot the caller owns or that is shared with them, including its instructions and model settings.

| Direction | Type |
| --- | --- |
| Response | [`BotRetrieveResponse`](./src/resources/bots/bots.ts) |

```ts
const bot = await client.bots.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### Change a Bot's instructions, name, avatar, model, effort or fast mode

Change a Bot's instructions, name, project, look (its drawn avatar), model, effort or fast mode. Only the Bot's owner can change it. Omitted fields keep their values; a null `projectId` removes the Bot's project. An uploaded profile image shows instead of the look until deleteBotIcon removes it.

| Direction | Type |
| --- | --- |
| Request | [`BotUpdateParams`](./src/resources/bots/bots.ts) |
| Response | [`BotUpdateResponse`](./src/resources/bots/bots.ts) |

```ts
const bot = await client.bots.update('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### Delete a Bot

| Direction | Type |
| --- | --- |
| Response | [`BotDeleteResponse`](./src/resources/bots/bots.ts) |

```ts
const bot = await client.bots.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### Stop a Bot's current turn

| Direction | Type |
| --- | --- |
| Response | [`BotStopResponse`](./src/resources/bots/bots.ts) |

```ts
const bot = await client.bots.stop('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### Draft a Bot from a session

Draft a name, project and instructions for a new Bot that keeps doing a session's job, from a session the caller can read, such as the agent's own session when asked to turn itself into a Bot. This only drafts: it creates no Bot and changes nothing, the session included. To create the Bot, pass the returned `name`, `projectId` and `instructions` to createBot. It needs the `bot:write` permission, and Bots can't call it. Callers who can't read the session's messages get its title as the name and empty instructions. Each member's draft of a session is reused briefly, and past the per-member and per-workspace limits the session's title and task are returned as they are.

| Direction | Type |
| --- | --- |
| Request | [`BotDraftFromSessionParams`](./src/resources/bots/bots.ts) |
| Response | [`BotDraftFromSessionResponse`](./src/resources/bots/bots.ts) |

```ts
const bot = await client.bots.draftFromSession({
  sessionId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
});
```

### Resume a Bot's stopped turn

Run a Bot's latest stopped turn again. Adds a message from the caller that quotes the stopped messages and asks the Bot to finish where it left off, then wakes it. Fails while the Bot is working, while messages wait to run, or when its latest turn wasn't stopped.

| Direction | Type |
| --- | --- |
| Response | [`BotResumeResponse`](./src/resources/bots/bots.ts) |

```ts
const bot = await client.bots.resume('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### `Bots Models`

#### List available Bot models

List the models a Bot can run on in this workspace, with the effort levels and fast mode each offers. Use a model name from here as `model` when creating or updating a Bot.

| Direction | Type |
| --- | --- |
| Request | [`ModelListParams`](./src/resources/bots/models.ts) |
| Response | [`ModelListResponse`](./src/resources/bots/models.ts) |

```ts
const model = await client.bots.models.list({
  limit: 50,
});
```

### `Bots Messages`

#### List Bot messages

| Direction | Type |
| --- | --- |
| Request | [`MessageListParams`](./src/resources/bots/messages.ts) |
| Response | [`MessageListResponse`](./src/resources/bots/messages.ts) |

```ts
const message = await client.bots.messages.list('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  limit: 50,
});
```

#### Send a message to a Bot

| Direction | Type |
| --- | --- |
| Request | [`MessageCreateParams`](./src/resources/bots/messages.ts) |
| Response | [`MessageCreateResponse`](./src/resources/bots/messages.ts) |

```ts
const message = await client.bots.messages.create('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  content: 'x',
});
```

### `Bots Exchanges`

#### Read the message history with another Bot

| Direction | Type |
| --- | --- |
| Request | [`ExchangeListParams`](./src/resources/bots/exchanges.ts) |
| Response | [`ExchangeListResponse`](./src/resources/bots/exchanges.ts) |

```ts
const exchange = await client.bots.exchanges.list('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  botId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
  limit: 50,
});
```

### `Bots Routines`

#### List Bot routines

| Direction | Type |
| --- | --- |
| Request | [`RoutineListParams`](./src/resources/bots/routines.ts) |
| Response | [`RoutineListResponse`](./src/resources/bots/routines.ts) |

```ts
const routine = await client.bots.routines.list('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  limit: 50,
});
```

#### Create a routine for a Bot

| Direction | Type |
| --- | --- |
| Request | [`RoutineCreateParams`](./src/resources/bots/routines.ts) |
| Response | [`RoutineCreateResponse`](./src/resources/bots/routines.ts) |

```ts
const routine = await client.bots.routines.create('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  name: 'x',
  instructions: 'x',
  schedule: {
    type: 'once',
    runAt: '2024-01-01T00:00:00.000Z',
  },
});
```

#### Pause or resume a Bot routine

| Direction | Type |
| --- | --- |
| Request | [`RoutineUpdateParams`](./src/resources/bots/routines.ts) |
| Response | [`RoutineUpdateResponse`](./src/resources/bots/routines.ts) |

```ts
const routine = await client.bots.routines.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  botId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
  paused: false,
});
```

#### Delete a Bot routine

| Direction | Type |
| --- | --- |
| Request | [`RoutineDeleteParams`](./src/resources/bots/routines.ts) |
| Response | [`RoutineDeleteResponse`](./src/resources/bots/routines.ts) |

```ts
const routine = await client.bots.routines.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  botId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
});
```

### `Bots Icon`

#### Retrieve a short-lived URL for a Bot's profile image

| Direction | Type |
| --- | --- |
| Response | [`IconRetrieveResponse`](./src/resources/bots/icon.ts) |

```ts
const icon = await client.bots.icon.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

#### Upload or replace a Bot's profile image

| Direction | Type |
| --- | --- |
| Request | [`IconUpdateParams`](./src/resources/bots/icon.ts) |
| Response | [`IconUpdateResponse`](./src/resources/bots/icon.ts) |

```ts
const icon = await client.bots.icon.update('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  file: new File(['file'], 'file'),
});
```

#### Remove a Bot's profile image

| Direction | Type |
| --- | --- |
| Response | [`IconDeleteResponse`](./src/resources/bots/icon.ts) |

```ts
const icon = await client.bots.icon.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

### `Bots Shares`

#### List shares

List the people, teams and organization this is shared with. Requires Write on it.

| Direction | Type |
| --- | --- |
| Request | [`ShareListParams`](./src/resources/bots/shares.ts) |
| Response | [`ShareListResponse`](./src/resources/bots/shares.ts) |

```ts
const share = await client.bots.shares.list('botId', {
  limit: 50,
});
```

#### Share

Share with a person, a team or the whole organization. Each member then acts only as far as their role allows. Requires Write on it.

| Direction | Type |
| --- | --- |
| Request | [`ShareCreateParams`](./src/resources/bots/shares.ts) |
| Response | [`ShareCreateResponse`](./src/resources/bots/shares.ts) |

```ts
const share = await client.bots.shares.create('botId', {
  type: 'user',
  id: 'x',
});
```

#### Remove a share

Stop sharing with one person, team or the organization. Requires Write on it.

| Direction | Type |
| --- | --- |
| Request | [`ShareDeleteParams`](./src/resources/bots/shares.ts) |
| Response | [`ShareDeleteResponse`](./src/resources/bots/shares.ts) |

```ts
const share = await client.bots.shares.delete('shareId', {
  botId: 'botId',
});
```

### `Bots McpServers`

#### List a Bot's MCP servers and whether it can use each

| Direction | Type |
| --- | --- |
| Response | [`McpServerListResponse`](./src/resources/bots/mcp-servers/mcp-servers.ts) |

```ts
const mcpServer = await client.bots.mcpServers.list('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

#### Remove one of the MCP servers a Bot can use

| Direction | Type |
| --- | --- |
| Request | [`McpServerRemoveParams`](./src/resources/bots/mcp-servers/mcp-servers.ts) |
| Response | [`McpServerRemoveResponse`](./src/resources/bots/mcp-servers/mcp-servers.ts) |

```ts
const mcpServer = await client.bots.mcpServers.remove('serverId', {
  botId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
});
```

#### `Bots McpServers Tools`

##### List the tools one of a Bot's MCP servers gives it

| Direction | Type |
| --- | --- |
| Request | [`ToolListParams`](./src/resources/bots/mcp-servers/tools.ts) |
| Response | [`ToolListResponse`](./src/resources/bots/mcp-servers/tools.ts) |

```ts
const tool = await client.bots.mcpServers.tools.list('serverId', {
  botId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
});
```

### `Bots McpRequests`

#### List a Bot's requests to enable or install MCP servers

| Direction | Type |
| --- | --- |
| Response | [`McpRequestListResponse`](./src/resources/bots/mcp-requests.ts) |

```ts
const mcpRequest = await client.bots.mcpRequests.list('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

#### Enable the workspace MCP server a Bot asked for

| Direction | Type |
| --- | --- |
| Request | [`McpRequestEnableParams`](./src/resources/bots/mcp-requests.ts) |
| Response | [`McpRequestEnableResponse`](./src/resources/bots/mcp-requests.ts) |

```ts
const mcpRequest = await client.bots.mcpRequests.enable('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  botId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
});
```

#### Remove the MCP server a Bot asked to stop using

| Direction | Type |
| --- | --- |
| Request | [`McpRequestRemoveParams`](./src/resources/bots/mcp-requests.ts) |
| Response | [`McpRequestRemoveResponse`](./src/resources/bots/mcp-requests.ts) |

```ts
const mcpRequest = await client.bots.mcpRequests.remove('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  botId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
});
```

#### Install the MCP server a Bot asked for: returns where to sign in with OAuth, or connects it with an API key

| Direction | Type |
| --- | --- |
| Request | [`McpRequestConnectParams`](./src/resources/bots/mcp-requests.ts) |
| Response | [`McpRequestConnectResponse`](./src/resources/bots/mcp-requests.ts) |

```ts
const mcpRequest = await client.bots.mcpRequests.connect('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  botId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
});
```

#### Turn down the MCP server a Bot asked for

| Direction | Type |
| --- | --- |
| Request | [`McpRequestDismissParams`](./src/resources/bots/mcp-requests.ts) |
| Response | [`McpRequestDismissResponse`](./src/resources/bots/mcp-requests.ts) |

```ts
const mcpRequest = await client.bots.mcpRequests.dismiss('7c9e6679-7425-40de-944b-e07fc1f90ae7', {
  botId: '7c9e6679-7425-40de-944b-e07fc1f90ae7',
});
```

### `Bots Slack`

#### Whether a Bot has its own Slack app, and whether it can get one

| Direction | Type |
| --- | --- |
| Response | [`SlackRetrieveResponse`](./src/resources/bots/slack.ts) |

```ts
const slack = await client.bots.slack.retrieve('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

#### Create a Bot's own Slack app, or reuse it, and return where to install it

| Direction | Type |
| --- | --- |
| Request | [`SlackCreateParams`](./src/resources/bots/slack.ts) |
| Response | [`SlackCreateResponse`](./src/resources/bots/slack.ts) |

```ts
const slack = await client.bots.slack.create('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

#### Delete a Bot's own Slack app

| Direction | Type |
| --- | --- |
| Response | [`SlackDeleteResponse`](./src/resources/bots/slack.ts) |

```ts
const slack = await client.bots.slack.delete('7c9e6679-7425-40de-944b-e07fc1f90ae7');
```

#### Connect a Slack app configuration token, so the workspace's Bots can get their own Slack apps

| Direction | Type |
| --- | --- |
| Request | [`SlackConnectConfigurationParams`](./src/resources/bots/slack.ts) |
| Response | [`SlackConnectConfigurationResponse`](./src/resources/bots/slack.ts) |

```ts
const slack = await client.bots.slack.connectConfiguration({
  refreshToken: 'x',
});
```

#### Finish installing a Bot's own Slack app, from the page Slack returns to, as the member who started it

| Direction | Type |
| --- | --- |
| Request | [`SlackCompleteInstallParams`](./src/resources/bots/slack.ts) |
| Response | [`SlackCompleteInstallResponse`](./src/resources/bots/slack.ts) |

```ts
const slack = await client.bots.slack.completeInstall({
  code: 'x',
  state: 'x',
});
```

### `Bots Templates`

#### List Bot templates

List the ready-made Bots a new Bot can start from, in the order they are listed. Pass a template id as `templateId` when creating a Bot.

| Direction | Type |
| --- | --- |
| Request | [`TemplateListParams`](./src/resources/bots/templates.ts) |
| Response | [`TemplateListResponse`](./src/resources/bots/templates.ts) |

```ts
const template = await client.bots.templates.list({
  limit: 50,
});
```

#### Retrieve a Bot template

Retrieve a Bot template: its instructions, look and what it does.

| Direction | Type |
| --- | --- |
| Response | [`TemplateRetrieveResponse`](./src/resources/bots/templates.ts) |

```ts
const template = await client.bots.templates.retrieve('templateId');
```
