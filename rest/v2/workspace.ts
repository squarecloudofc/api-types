import type {
	ApplicationId,
	DatabaseId,
	ISODateString,
	UserId,
	WorkspaceId,
} from "../../common/v2";
import type {
	APIWorkspaceIcon,
	WorkspaceInviteGroup,
} from "../../payloads/v2/workspace";

/**
 * Body of `POST /v2/workspaces`, which creates a workspace you own.
 *
 * Workspaces are available on the Standard, Pro and Enterprise plans, up to
 * the plan's workspace limit.
 *
 * @see https://docs.squarecloud.app/en/api-reference/endpoint/workspace/create
 */
export interface RESTPostAPIWorkspaceJSONBody {
	/** The workspace name, 1 to 32 letters, numbers, spaces, hyphens or underscores. */
	name: string;
}

/**
 * Body of `PATCH /v2/workspaces`, which changes the name, the icon or the
 * two-factor requirement of a workspace. Send at least one of `name`, `icon`
 * and `require_2fa`, or the update fails with 400 `INVALID_INPUT`. Only the
 * owner can update it, once every 10 seconds.
 *
 * @see https://docs.squarecloud.app/en/api-reference/endpoint/workspace/update
 */
export interface RESTPatchAPIWorkspaceJSONBody {
	workspaceId: WorkspaceId;
	/** The new name, 1 to 32 letters (accented ones too), numbers, spaces, hyphens or underscores. */
	name?: string;
	/** The new icon, or `null` to remove it. Other values fail with 400 `INVALID_ICON`. */
	icon?: APIWorkspaceIcon | null;
	/** Whether members need two-factor authentication. Only a dashboard session can send it: an API key gets 403 `ACCESS_DENIED`. */
	require_2fa?: boolean;
}

/**
 * Body of `DELETE /v2/workspaces`, which deletes a workspace. Only its owner
 * can delete it.
 *
 * @see https://docs.squarecloud.app/en/api-reference/endpoint/workspace/delete
 */
export interface RESTDeleteAPIWorkspaceJSONBody {
	workspaceId: WorkspaceId;
}

/**
 * Body of `POST /v2/workspaces/applications`, which shares your applications
 * with a workspace you own. Send `appId` for one application or `appIds` for
 * 1 to 20 at once, never both. A batch is all or nothing. A workspace holds
 * up to 100 applications.
 *
 * @see https://docs.squarecloud.app/en/api-reference/endpoint/workspace/apps/add
 */
export interface RESTPostAPIWorkspaceApplicationsJSONBody {
	workspaceId: WorkspaceId;
	/** One application to share. */
	appId?: ApplicationId;
	/** 1 to 20 applications to share at once. */
	appIds?: ApplicationId[];
}

/**
 * Body of `DELETE /v2/workspaces/applications`, which stops sharing an
 * application with a workspace. Only the workspace owner can do it.
 *
 * @see https://docs.squarecloud.app/en/api-reference/endpoint/workspace/apps/remove
 */
export interface RESTDeleteAPIWorkspaceApplicationsJSONBody {
	workspaceId: WorkspaceId;
	appId: ApplicationId;
}

/**
 * Body of `POST /v2/workspaces/databases`, which shares your databases with
 * a workspace you own. Send `databaseId` for one database or `databaseIds`
 * for 1 to 20 at once, never both. A batch is all or nothing. A workspace
 * holds up to 100 databases, and you can share 10 every 30 seconds.
 *
 * @see https://docs.squarecloud.app/en/api-reference/endpoint/workspace/databases/add
 */
export interface RESTPostAPIWorkspaceDatabasesJSONBody {
	workspaceId: WorkspaceId;
	/** One database to share. */
	databaseId?: DatabaseId;
	/** 1 to 20 databases to share at once. */
	databaseIds?: DatabaseId[];
}

/**
 * Body of `DELETE /v2/workspaces/databases`, which stops sharing a database
 * with a workspace. Only the workspace owner can do it, 10 times every 30
 * seconds.
 *
 * @see https://docs.squarecloud.app/en/api-reference/endpoint/workspace/databases/remove
 */
export interface RESTDeleteAPIWorkspaceDatabasesJSONBody {
	workspaceId: WorkspaceId;
	databaseId: DatabaseId;
}

/**
 * Body of `DELETE /v2/workspaces/leave`, which removes you from a workspace
 * you are a member of. The owner cannot leave and deletes the workspace
 * instead.
 *
 * @see https://docs.squarecloud.app/en/api-reference/endpoint/workspace/leave
 */
export interface RESTDeleteAPIWorkspaceLeaveJSONBody {
	workspaceId: WorkspaceId;
}

/**
 * Body of `POST /v2/workspaces/members`, which adds a member with the invite
 * code they generated.
 *
 * @see https://docs.squarecloud.app/en/api-reference/endpoint/workspace/members/invite
 */
export interface RESTPostAPIWorkspaceMembersJSONBody {
	workspaceId: WorkspaceId;
	/** The invite code the new member generated, valid for 5 minutes. */
	code: string;
	/** The role to give the new member. */
	group: WorkspaceInviteGroup;
	/**
	 * When the member's access ends: a date such as `2026-12-31`, which means
	 * midnight UTC, or a date and time with its zone. It must be in the future
	 * and at most 365 days ahead, or the call fails with 400
	 * `INVALID_EXPIRES_AT`. Leave it out for access that does not expire.
	 */
	expires_at?: ISODateString;
}

/**
 * Body of `PATCH /v2/workspaces/members`, which changes a member's role,
 * access deadline or alerts. Send at least one of `group`, `expires_at` and
 * `alerts`. The owner cannot edit themselves, and a member can only send
 * `alerts: false` for themselves.
 *
 * @see https://docs.squarecloud.app/en/api-reference/endpoint/workspace/members/perms
 */
export interface RESTPatchAPIWorkspaceMembersJSONBody {
	workspaceId: WorkspaceId;
	memberId: UserId;
	/** The new role. */
	group?: WorkspaceInviteGroup;
	/**
	 * When the member's access ends, in the same format as when you add a
	 * member, or `null` to remove the deadline.
	 */
	expires_at?: ISODateString | null;
	/** Whether the member gets the workspace's alerts. Only the owner can turn them on. */
	alerts?: boolean;
}

/**
 * Body of `DELETE /v2/workspaces/members`, which removes a member. Only the
 * workspace owner can do it.
 *
 * @see https://docs.squarecloud.app/en/api-reference/endpoint/workspace/members/kick
 */
export interface RESTDeleteAPIWorkspaceMembersJSONBody {
	workspaceId: WorkspaceId;
	memberId: UserId;
}
