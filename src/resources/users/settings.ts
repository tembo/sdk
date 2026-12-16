// File generated from our OpenAPI spec by Scalar. See README.md for details.

import { APIResource } from '../../resource';
import { APIPromise } from '../../api-promise';
import type { RequestOptions } from '../../internal/request-options';
import { path as __scalarPath } from '../../internal/utils/path';

export class Settings extends APIResource {
  /**
   * Retrieve user preferences without exposing stored credentials.
   *
   * @param {string} userID
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<SettingRetrieveResponse>} Retrieve user settings
   *
   * @example
   * ```ts
   * const setting = await client.users.settings.retrieve('userId');
   * ```
   */
  retrieve(userID: string, options?: RequestOptions): APIPromise<SettingRetrieveResponse> {
    return this._client.get(__scalarPath`/v1/users/${userID}/settings`, options);
  }

  /**
   * Configure personal agent/model and project defaults, system instructions, follow-up queue/steer behavior, VM restart, commit signing/attribution, notifications, themes, and review layout. Updates preserve unrelated settings.
   *
   * @param {string} userID
   * @param {SettingUpdateParams} [body] - The request body to send.
   * @param {RequestOptions} [options] - Options to apply to the request, such as headers and an abort signal.
   * @returns {APIPromise<SettingUpdateResponse>} Update user settings
   *
   * @example
   * ```ts
   * const setting = await client.users.settings.update('userId');
   * ```
   */
  update(
    userID: string,
    body: SettingUpdateParams | null | undefined = {},
    options?: RequestOptions,
  ): APIPromise<SettingUpdateResponse> {
    return this._client.patch(__scalarPath`/v1/users/${userID}/settings`, { body, ...options });
  }
}

export interface SettingRetrieveResponse {
  defaultSessionAudienceByWorkspace?: Record<
    string,
    Array<
      | SettingRetrieveResponse.UnionMember0
      | SettingRetrieveResponse.UnionMember1
      | SettingRetrieveResponse.UnionMember2
    >
  >;
  autoRestartVm?: boolean;
  defaultProjectId?: string | null;
  defaultSessionVisibilityByWorkspace?: Record<string, 'private' | 'public'>;
  gpgKey?: string;
  includeTemboCommitAttribution?: boolean;
  openPullRequestsAsBot?: boolean;
  desktopNotificationsEnabled?: boolean;
  desktopNotificationPreferences?: SettingRetrieveResponse.DesktopNotificationPreferences;
  phoneNotificationsEnabled?: boolean;
  phoneNotificationPreferences?: SettingRetrieveResponse.PhoneNotificationPreferences;
  mutedBots?: Array<string>;
  hasDesktopApp?: boolean;
  openLinksInDesktopApp?: boolean;
  openPullRequestLinksInTembo?: boolean;
  appearancePreferences?: SettingRetrieveResponse.AppearancePreferences;
  appSidebarPreferences?: SettingRetrieveResponse.AppSidebarPreferences;
  diffPreferences?: SettingRetrieveResponse.DiffPreferences;
  dashboardPreferences?: SettingRetrieveResponse.DashboardPreferences;
  composerPreferences?: SettingRetrieveResponse.ComposerPreferences;
  reviewPreferences?: SettingRetrieveResponse.ReviewPreferences;
  diffLightTheme?: string;
  diffDarkTheme?: string;
  /**
   * @pattern ^[^:]+:[^:]+(?::[^:]+)?$
   */
  defaultAgent?: string;
  defaultFastMode?: boolean;
  followUpBehavior?: 'queue' | 'steer';
  /**
   * @maxLength 4096
   */
  customSystemPrompt?: string;
  /**
   * @maxLength 4096
   */
  botInstructions?: string;
  fallbackToApiOnSubscriptionLimit?: boolean;
}

export namespace SettingRetrieveResponse {
  export interface UnionMember0 {
    /**
     * One active member.
     */
    type: 'user';
    /**
     * User ID of an active member.
     * @minLength 1
     */
    id: string;
  }

  export interface UnionMember1 {
    /**
     * Every member of a team.
     */
    type: 'team';
    /**
     * Team ID in this organization.
     * @minLength 1
     */
    id: string;
  }

  export interface UnionMember2 {
    /**
     * Everyone in the organization.
     */
    type: 'organization';
  }

  export interface DesktopNotificationPreferences {
    awaitingApproval?: boolean;
    pullRequestOpened?: boolean;
    pullRequestReviewRequested?: boolean;
    botReplied?: boolean;
  }

  export interface PhoneNotificationPreferences {
    awaitingApproval?: boolean;
    pullRequestOpened?: boolean;
    pullRequestReviewRequested?: boolean;
    botReplied?: boolean;
  }

  export interface AppearancePreferences {
    appTheme?: 'light' | 'dark' | 'system';
    accentTheme?: AppearancePreferences.AccentTheme;
  }

  export namespace AppearancePreferences {
    export interface AccentTheme {
      themeId?: string;
      customSurface?: string | null;
      customAccent?: string | null;
      customIntensity?: number;
      systemLight?: string;
      systemDark?: string;
    }
  }

  export interface AppSidebarPreferences {
    open?: boolean;
    sessionOwnerScope?: 'mine' | 'team';
    sessionSortBy?: 'manual' | 'createdAt' | 'updatedAt';
    sessionOrganization?: 'list' | 'project';
    showArchivedSessions?: boolean;
    nestSubSessions?: boolean;
    showActivity?: boolean;
    width?: number;
    rightSidebar?: Record<string, AppSidebarPreferences.RightSidebar>;
    botOrder?: Array<string>;
    hiddenBots?: Array<string>;
    pinnedBots?: Array<string>;
    showPinnedBots?: boolean;
    botFoldersByWorkspace?: Record<string, Array<AppSidebarPreferences.BotFoldersByWorkspace>>;
    railItems?: Array<string>;
    sessionFilters?: Record<string, Array<string>>;
  }

  export namespace AppSidebarPreferences {
    export interface RightSidebar {
      open?: boolean;
      width?: string;
    }

    export interface BotFoldersByWorkspace {
      id: string;
      name: string;
      color:
        | 'red'
        | 'orange'
        | 'amber'
        | 'lime'
        | 'green'
        | 'emerald'
        | 'teal'
        | 'sky'
        | 'blue'
        | 'indigo'
        | 'violet'
        | 'purple'
        | 'magenta'
        | 'pink'
        | 'brown'
        | 'olive'
        | 'slate'
        | 'graphite'
        | 'neutral'
        | 'yellow';
      botIds: Array<string>;
    }
  }

  export interface DiffPreferences {
    style?: 'unified' | 'split';
    indicators?: 'classic' | 'bars' | 'none';
    overflow?: 'scroll' | 'wrap';
    showLineNumbers?: boolean;
    expandUnchanged?: boolean;
    showFileTree?: boolean;
    fileTreePosition?: 'left' | 'right';
    fileTreeView?: 'list' | 'tree';
    lightTheme?: string;
    darkTheme?: string;
  }

  export interface DashboardPreferences {
    taskFilters?: DashboardPreferences.TaskFilters;
  }

  export namespace DashboardPreferences {
    export interface TaskFilters {
      statusFilter?: Array<string>;
      sortBy?: 'createdAt' | 'updatedAt';
      searchQuery?: string;
      integrationType?: Array<string>;
      externalId?: string;
      projectFilter?: Array<string>;
      authorFilter?: Array<string>;
      prStatusFilter?: Array<string>;
      automationFilter?: Array<string>;
    }
  }

  export interface ComposerPreferences {
    lastSelectedRepositories?: Array<ComposerPreferences.LastSelectedRepository>;
  }

  export namespace ComposerPreferences {
    export interface LastSelectedRepository {
      id: string;
      name?: string;
      type?: string;
    }
  }

  export interface ReviewPreferences {
    fileSortMode?: 'tree' | 'path-asc' | 'path-desc' | 'largest' | 'smallest';
    excludedFilePatterns?: Array<string>;
    sections?: Record<string, boolean>;
    hideBotComments?: boolean;
    layout?: ReviewPreferences.Layout;
  }

  export namespace ReviewPreferences {
    export interface Layout {
      focusChatHeight?: number;
      activeTab?: string;
      activeViewMode?: string;
      focusChatOpen?: boolean;
      focusMode?: boolean;
      leftDesktopSidebarOpen?: boolean;
      leftDesktopSidebarWidth?: number;
      rightDesktopSidebarOpen?: boolean;
      rightDesktopSidebarWidth?: number;
    }
  }
}

export interface SettingUpdateParams {
  /**
   * Default people, teams, or workspace access for new sessions, keyed by workspace ID.
   */
  defaultSessionAudienceByWorkspace?: Record<
    string,
    Array<
      SettingUpdateParams.UnionMember0 | SettingUpdateParams.UnionMember1 | SettingUpdateParams.UnionMember2
    >
  >;
  /**
   * Default visibility for your new sessions, keyed by workspace ID.
   */
  defaultSessionVisibilityByWorkspace?: Record<string, 'private' | 'public'>;
  /**
   * Automatically restart a session VM when needed.
   */
  autoRestartVm?: boolean;
  /**
   * Default project environment for new sessions, or null to clear the preference.
   * @minLength 1
   * @maxLength 255
   */
  defaultProjectId?: string | null;
  /**
   * GPG signing key configuration. This value is returned by retrieveUserSettings.
   * @maxLength 32768
   */
  gpgKey?: string;
  /**
   * Include Tembo attribution in agent-created commits.
   */
  includeTemboCommitAttribution?: boolean;
  /**
   * Open GitHub pull requests as the Tembo bot instead of your personal account.
   */
  openPullRequestsAsBot?: boolean;
  /**
   * Enable or disable desktop notifications.
   */
  desktopNotificationsEnabled?: boolean;
  /**
   * Notification types to show on the desktop.
   */
  desktopNotificationPreferences?: SettingUpdateParams.DesktopNotificationPreferences;
  /**
   * Enable or disable phone push notifications. Until a phone setting is changed, follows desktopNotificationsEnabled; the first change saves every phone setting.
   */
  phoneNotificationsEnabled?: boolean;
  /**
   * Notification types to push to your phone. Until a phone setting is changed, each follows desktopNotificationPreferences; the first change saves every phone setting.
   */
  phoneNotificationPreferences?: SettingUpdateParams.PhoneNotificationPreferences;
  /**
   * IDs of Bots whose notifications you muted: their messages and the sessions they started stay quiet on the web, desktop and phone. Replaces the saved list.
   * @maxItems 500
   */
  mutedBots?: Array<string>;
  /**
   * Whether the user has signed in to the Tembo desktop app.
   */
  hasDesktopApp?: boolean;
  /**
   * Open Tembo links from the browser in the desktop app when it is installed.
   */
  openLinksInDesktopApp?: boolean;
  /**
   * Open pull request links in Tembo Review. When false, they open on GitHub, GitLab, or Bitbucket.
   */
  openPullRequestLinksInTembo?: boolean;
  /**
   * Theme, accent, and appearance preferences. Nested updates preserve unrelated preferences.
   */
  appearancePreferences?: SettingUpdateParams.AppearancePreferences;
  /**
   * Application sidebar layout preferences.
   */
  appSidebarPreferences?: SettingUpdateParams.AppSidebarPreferences;
  /**
   * Diff display and comparison preferences.
   */
  diffPreferences?: SettingUpdateParams.DiffPreferences;
  /**
   * Dashboard task-filter preferences.
   */
  dashboardPreferences?: SettingUpdateParams.DashboardPreferences;
  /**
   * Message composer preferences, including selected repositories.
   */
  composerPreferences?: SettingUpdateParams.ComposerPreferences;
  /**
   * Code review file sorting, exclusions, bot comment visibility, and layout preferences.
   */
  reviewPreferences?: SettingUpdateParams.ReviewPreferences;
  /**
   * Diff syntax theme for light mode.
   * @maxLength 255
   */
  diffLightTheme?: string;
  /**
   * Diff syntax theme for dark mode.
   * @maxLength 255
   */
  diffDarkTheme?: string;
  /**
   * Default coding agent and model key. Null clears the preference.
   * @maxLength 255
   * @pattern ^[^:]+:[^:]+(?::[^:]+)?$
   */
  defaultAgent?: string | null;
  /**
   * Enable Fast mode by default for new sessions with supported agents.
   */
  defaultFastMode?: boolean;
  /**
   * Default follow-up delivery: queue a new turn or steer an active turn.
   */
  followUpBehavior?: 'queue' | 'steer';
  /**
   * Personal system instructions supplied to agents.
   * @maxLength 4096
   */
  customSystemPrompt?: string;
  /**
   * Instructions supplied to every Bot the user owns. Sessions do not get them.
   * @maxLength 4096
   */
  botInstructions?: string;
  /**
   * Use the API key or Tembo inference when your subscriptions run out. Overrides the organization setting; null uses the organization setting.
   */
  fallbackToApiOnSubscriptionLimit?: boolean | null;
}

export namespace SettingUpdateParams {
  export interface UnionMember0 {
    /**
     * One active member.
     */
    type: 'user';
    /**
     * User ID of an active member.
     * @minLength 1
     */
    id: string;
  }

  export interface UnionMember1 {
    /**
     * Every member of a team.
     */
    type: 'team';
    /**
     * Team ID in this organization.
     * @minLength 1
     */
    id: string;
  }

  export interface UnionMember2 {
    /**
     * Everyone in the organization.
     */
    type: 'organization';
  }

  export interface DesktopNotificationPreferences {
    awaitingApproval?: boolean;
    pullRequestOpened?: boolean;
    pullRequestReviewRequested?: boolean;
    botReplied?: boolean;
  }

  export interface PhoneNotificationPreferences {
    awaitingApproval?: boolean;
    pullRequestOpened?: boolean;
    pullRequestReviewRequested?: boolean;
    botReplied?: boolean;
  }

  export interface AppearancePreferences {
    appTheme?: 'light' | 'dark' | 'system';
    accentTheme?: AppearancePreferences.AccentTheme;
  }

  export namespace AppearancePreferences {
    export interface AccentTheme {
      /**
       * @maxLength 255
       */
      themeId?: string;
      /**
       * @maxLength 4096
       */
      customSurface?: string | null;
      /**
       * @maxLength 4096
       */
      customAccent?: string | null;
      /**
       * @minimum 0.25
       * @maximum 2
       */
      customIntensity?: number;
      /**
       * @maxLength 255
       */
      systemLight?: string;
      /**
       * @maxLength 255
       */
      systemDark?: string;
    }
  }

  export interface AppSidebarPreferences {
    open?: boolean;
    sessionOwnerScope?: 'mine' | 'team';
    sessionSortBy?: 'manual' | 'createdAt' | 'updatedAt';
    sessionOrganization?: 'list' | 'project';
    showArchivedSessions?: boolean;
    nestSubSessions?: boolean;
    showActivity?: boolean;
    /**
     * @minimum 0
     * @maximum 10000
     */
    width?: number;
    rightSidebar?: Record<string, AppSidebarPreferences.RightSidebar>;
    /**
     * @maxItems 500
     */
    botOrder?: Array<string>;
    /**
     * @maxItems 500
     */
    hiddenBots?: Array<string>;
    /**
     * @maxItems 500
     */
    pinnedBots?: Array<string>;
    showPinnedBots?: boolean;
    botFoldersByWorkspace?: Record<string, Array<AppSidebarPreferences.BotFoldersByWorkspace>>;
    /**
     * @maxItems 50
     */
    railItems?: Array<string>;
    sessionFilters?: Record<string, Array<string>>;
  }

  export namespace AppSidebarPreferences {
    export interface RightSidebar {
      open?: boolean;
      /**
       * @maxLength 255
       */
      width?: string;
    }

    export interface BotFoldersByWorkspace {
      /**
       * @minLength 1
       * @maxLength 64
       */
      id: string;
      /**
       * @minLength 1
       * @maxLength 100
       */
      name: string;
      color:
        | 'red'
        | 'orange'
        | 'amber'
        | 'lime'
        | 'green'
        | 'emerald'
        | 'teal'
        | 'sky'
        | 'blue'
        | 'indigo'
        | 'violet'
        | 'purple'
        | 'magenta'
        | 'pink'
        | 'brown'
        | 'olive'
        | 'slate'
        | 'graphite'
        | 'neutral'
        | 'yellow';
      /**
       * @maxItems 500
       */
      botIds: Array<string>;
    }
  }

  export interface DiffPreferences {
    style?: 'unified' | 'split';
    indicators?: 'classic' | 'bars' | 'none';
    overflow?: 'scroll' | 'wrap';
    showLineNumbers?: boolean;
    expandUnchanged?: boolean;
    showFileTree?: boolean;
    fileTreePosition?: 'left' | 'right';
    fileTreeView?: 'list' | 'tree';
    /**
     * @maxLength 255
     */
    lightTheme?: string;
    /**
     * @maxLength 255
     */
    darkTheme?: string;
  }

  export interface DashboardPreferences {
    taskFilters?: DashboardPreferences.TaskFilters;
  }

  export namespace DashboardPreferences {
    export interface TaskFilters {
      /**
       * @maxItems 100
       */
      statusFilter?: Array<string>;
      sortBy?: 'createdAt' | 'updatedAt';
      /**
       * @maxLength 4096
       */
      searchQuery?: string;
      /**
       * @maxItems 100
       */
      integrationType?: Array<string>;
      /**
       * @maxLength 4096
       */
      externalId?: string;
      /**
       * @maxItems 100
       */
      projectFilter?: Array<string>;
      /**
       * @maxItems 100
       */
      authorFilter?: Array<string>;
      /**
       * @maxItems 100
       */
      prStatusFilter?: Array<string>;
      /**
       * @maxItems 100
       */
      automationFilter?: Array<string>;
    }
  }

  export interface ComposerPreferences {
    /**
     * @maxItems 100
     */
    lastSelectedRepositories?: Array<ComposerPreferences.LastSelectedRepository>;
  }

  export namespace ComposerPreferences {
    export interface LastSelectedRepository {
      /**
       * @maxLength 4096
       */
      id: string;
      /**
       * @maxLength 4096
       */
      name?: string;
      /**
       * @maxLength 255
       */
      type?: string;
    }
  }

  export interface ReviewPreferences {
    fileSortMode?: 'tree' | 'path-asc' | 'path-desc' | 'largest' | 'smallest';
    /**
     * @maxItems 100
     */
    excludedFilePatterns?: Array<string>;
    sections?: Record<string, boolean>;
    hideBotComments?: boolean;
    layout?: ReviewPreferences.Layout;
  }

  export namespace ReviewPreferences {
    export interface Layout {
      /**
       * @maximum 10000
       * @exclusiveMinimum 0
       */
      focusChatHeight?: number;
      /**
       * @maxLength 255
       */
      activeTab?: string;
      /**
       * @maxLength 255
       */
      activeViewMode?: string;
      focusChatOpen?: boolean;
      focusMode?: boolean;
      leftDesktopSidebarOpen?: boolean;
      /**
       * @minimum 0
       * @maximum 10000
       */
      leftDesktopSidebarWidth?: number;
      rightDesktopSidebarOpen?: boolean;
      /**
       * @minimum 0
       * @maximum 10000
       */
      rightDesktopSidebarWidth?: number;
    }
  }
}

export interface SettingUpdateResponse {
  defaultSessionAudienceByWorkspace?: Record<
    string,
    Array<
      | SettingUpdateResponse.UnionMember0
      | SettingUpdateResponse.UnionMember1
      | SettingUpdateResponse.UnionMember2
    >
  >;
  autoRestartVm?: boolean;
  defaultProjectId?: string | null;
  defaultSessionVisibilityByWorkspace?: Record<string, 'private' | 'public'>;
  gpgKey?: string;
  includeTemboCommitAttribution?: boolean;
  openPullRequestsAsBot?: boolean;
  desktopNotificationsEnabled?: boolean;
  desktopNotificationPreferences?: SettingUpdateResponse.DesktopNotificationPreferences;
  phoneNotificationsEnabled?: boolean;
  phoneNotificationPreferences?: SettingUpdateResponse.PhoneNotificationPreferences;
  mutedBots?: Array<string>;
  hasDesktopApp?: boolean;
  openLinksInDesktopApp?: boolean;
  openPullRequestLinksInTembo?: boolean;
  appearancePreferences?: SettingUpdateResponse.AppearancePreferences;
  appSidebarPreferences?: SettingUpdateResponse.AppSidebarPreferences;
  diffPreferences?: SettingUpdateResponse.DiffPreferences;
  dashboardPreferences?: SettingUpdateResponse.DashboardPreferences;
  composerPreferences?: SettingUpdateResponse.ComposerPreferences;
  reviewPreferences?: SettingUpdateResponse.ReviewPreferences;
  diffLightTheme?: string;
  diffDarkTheme?: string;
  /**
   * @pattern ^[^:]+:[^:]+(?::[^:]+)?$
   */
  defaultAgent?: string;
  defaultFastMode?: boolean;
  followUpBehavior?: 'queue' | 'steer';
  /**
   * @maxLength 4096
   */
  customSystemPrompt?: string;
  /**
   * @maxLength 4096
   */
  botInstructions?: string;
  fallbackToApiOnSubscriptionLimit?: boolean;
}

export namespace SettingUpdateResponse {
  export interface UnionMember0 {
    /**
     * One active member.
     */
    type: 'user';
    /**
     * User ID of an active member.
     * @minLength 1
     */
    id: string;
  }

  export interface UnionMember1 {
    /**
     * Every member of a team.
     */
    type: 'team';
    /**
     * Team ID in this organization.
     * @minLength 1
     */
    id: string;
  }

  export interface UnionMember2 {
    /**
     * Everyone in the organization.
     */
    type: 'organization';
  }

  export interface DesktopNotificationPreferences {
    awaitingApproval?: boolean;
    pullRequestOpened?: boolean;
    pullRequestReviewRequested?: boolean;
    botReplied?: boolean;
  }

  export interface PhoneNotificationPreferences {
    awaitingApproval?: boolean;
    pullRequestOpened?: boolean;
    pullRequestReviewRequested?: boolean;
    botReplied?: boolean;
  }

  export interface AppearancePreferences {
    appTheme?: 'light' | 'dark' | 'system';
    accentTheme?: AppearancePreferences.AccentTheme;
  }

  export namespace AppearancePreferences {
    export interface AccentTheme {
      themeId?: string;
      customSurface?: string | null;
      customAccent?: string | null;
      customIntensity?: number;
      systemLight?: string;
      systemDark?: string;
    }
  }

  export interface AppSidebarPreferences {
    open?: boolean;
    sessionOwnerScope?: 'mine' | 'team';
    sessionSortBy?: 'manual' | 'createdAt' | 'updatedAt';
    sessionOrganization?: 'list' | 'project';
    showArchivedSessions?: boolean;
    nestSubSessions?: boolean;
    showActivity?: boolean;
    width?: number;
    rightSidebar?: Record<string, AppSidebarPreferences.RightSidebar>;
    botOrder?: Array<string>;
    hiddenBots?: Array<string>;
    pinnedBots?: Array<string>;
    showPinnedBots?: boolean;
    botFoldersByWorkspace?: Record<string, Array<AppSidebarPreferences.BotFoldersByWorkspace>>;
    railItems?: Array<string>;
    sessionFilters?: Record<string, Array<string>>;
  }

  export namespace AppSidebarPreferences {
    export interface RightSidebar {
      open?: boolean;
      width?: string;
    }

    export interface BotFoldersByWorkspace {
      id: string;
      name: string;
      color:
        | 'red'
        | 'orange'
        | 'amber'
        | 'lime'
        | 'green'
        | 'emerald'
        | 'teal'
        | 'sky'
        | 'blue'
        | 'indigo'
        | 'violet'
        | 'purple'
        | 'magenta'
        | 'pink'
        | 'brown'
        | 'olive'
        | 'slate'
        | 'graphite'
        | 'neutral'
        | 'yellow';
      botIds: Array<string>;
    }
  }

  export interface DiffPreferences {
    style?: 'unified' | 'split';
    indicators?: 'classic' | 'bars' | 'none';
    overflow?: 'scroll' | 'wrap';
    showLineNumbers?: boolean;
    expandUnchanged?: boolean;
    showFileTree?: boolean;
    fileTreePosition?: 'left' | 'right';
    fileTreeView?: 'list' | 'tree';
    lightTheme?: string;
    darkTheme?: string;
  }

  export interface DashboardPreferences {
    taskFilters?: DashboardPreferences.TaskFilters;
  }

  export namespace DashboardPreferences {
    export interface TaskFilters {
      statusFilter?: Array<string>;
      sortBy?: 'createdAt' | 'updatedAt';
      searchQuery?: string;
      integrationType?: Array<string>;
      externalId?: string;
      projectFilter?: Array<string>;
      authorFilter?: Array<string>;
      prStatusFilter?: Array<string>;
      automationFilter?: Array<string>;
    }
  }

  export interface ComposerPreferences {
    lastSelectedRepositories?: Array<ComposerPreferences.LastSelectedRepository>;
  }

  export namespace ComposerPreferences {
    export interface LastSelectedRepository {
      id: string;
      name?: string;
      type?: string;
    }
  }

  export interface ReviewPreferences {
    fileSortMode?: 'tree' | 'path-asc' | 'path-desc' | 'largest' | 'smallest';
    excludedFilePatterns?: Array<string>;
    sections?: Record<string, boolean>;
    hideBotComments?: boolean;
    layout?: ReviewPreferences.Layout;
  }

  export namespace ReviewPreferences {
    export interface Layout {
      focusChatHeight?: number;
      activeTab?: string;
      activeViewMode?: string;
      focusChatOpen?: boolean;
      focusMode?: boolean;
      leftDesktopSidebarOpen?: boolean;
      leftDesktopSidebarWidth?: number;
      rightDesktopSidebarOpen?: boolean;
      rightDesktopSidebarWidth?: number;
    }
  }
}
export declare namespace Settings {
  export {
    type SettingRetrieveResponse as SettingRetrieveResponse,
    type SettingUpdateResponse as SettingUpdateResponse,
    type SettingUpdateParams as SettingUpdateParams,
  };
}
