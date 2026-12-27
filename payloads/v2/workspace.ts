import type {
	APIPayload,
	ApplicationId,
	DatabaseId,
	ISODateString,
	UserId,
	WorkspaceId,
} from "../../common/v2";
import type { ApplicationLanguage } from "./application";
import type { DatabaseType } from "./database";

/**
 * The role of a workspace member. `owner` and `admin` can do everything.
 * `maintain` is the developer role: commits, application actions, files,
 * DNS, cache, environment variables, database data, and creating and
 * listing snapshots, but not restoring them. `manager` covers monitoring and
 * starting, stopping and restarting applications and databases, and `view`
 * can only read.
 *
 * @see https://docs.squarecloud.app/en/api-reference/endpoint/workspace/get
 */
export type WorkspaceMemberGroup =
	"owner" | "admin" | "maintain" | "manager" | "view";
/** The {@link WorkspaceMemberGroup} values by name. */
export const WorkspaceMemberGroup = {
	Owner: "owner",
	Admin: "admin",
	Maintain: "maintain",
	Manager: "manager",
	View: "view",
} as const;

/**
 * The roles you can give when you add a member or change a member's role.
 * `owner` is not one of them, because the members API cannot transfer
 * ownership.
 *
 * @see https://docs.squarecloud.app/en/api-reference/endpoint/workspace/members/invite
 * @see https://docs.squarecloud.app/en/api-reference/endpoint/workspace/members/perms
 */
export type WorkspaceInviteGroup = Exclude<WorkspaceMemberGroup, "owner">;

/**
 * One member of a workspace.
 *
 * @see https://docs.squarecloud.app/en/api-reference/endpoint/workspace/get
 */
export interface APIWorkspaceMember {
	id: UserId;
	/** The display name. It is `null` when it cannot be found, for example for a deleted account. */
	name: string | null;
	group: WorkspaceMemberGroup;
	/** When the member joined. For the owner, it is when the workspace was created. */
	joinedAt: ISODateString;
	/**
	 * When the member's access ends. It is `null` when it does not expire. A
	 * member whose access has ended can no longer reach the workspace.
	 */
	expires_at?: ISODateString | null;
	/**
	 * Whether the member gets the workspace's alerts. The owner sees it on
	 * every member, and a member only on their own entry.
	 */
	alerts?: boolean;
	/**
	 * When the member was last active, or `null` when it is not known. Only
	 * the owner and active admins see it.
	 */
	last_active_at?: ISODateString | null;
	/**
	 * Whether the member has two-factor authentication on. Only the owner
	 * sees it, on `GET /v2/workspaces/{workspaceId}`.
	 */
	two_factor?: boolean;
}

/**
 * An application shared with a workspace.
 *
 * @see https://docs.squarecloud.app/en/api-reference/endpoint/workspace/get
 */
export interface APIWorkspaceApp {
	id: ApplicationId;
	/** The display name. */
	name: string;
	/** The description. It is always present and is `null` when no description is set. */
	desc: string | null;
	/** The memory allocated to the application, in MB. */
	ram: number;
	lang: ApplicationLanguage;
	/** The default hostname. It is omitted or `null` when the application has none. */
	domain?: string | null;
	/** The custom domain. It is omitted or `null` when no custom domain is set. */
	custom?: string | null;
}

/**
 * A database the owner shared with a workspace. To act on it as a member,
 * use `<databaseId>-<workspaceId>` as the id in the database routes.
 *
 * @see https://docs.squarecloud.app/en/api-reference/endpoint/workspace/get
 */
export interface APIWorkspaceDatabase {
	id: DatabaseId;
	/** The display name. */
	name: string;
	type: DatabaseType;
	/** The memory allocated to the database, in MB. */
	ram: number;
}

/** The glyph of a workspace icon. */
export type WorkspaceIconName =
	| "briefcase"
	| "buildings"
	| "code"
	| "terminal"
	| "rocket"
	| "robot"
	| "game-controller"
	| "storefront"
	| "shopping-cart"
	| "globe"
	| "lightning"
	| "flask"
	| "graduation-cap"
	| "heart"
	| "music-note"
	| "camera"
	| "palette"
	| "chat-circle"
	| "users-three"
	| "shield-check"
	| "database"
	| "cpu"
	| "leaf"
	| "star";

/** The color of a workspace icon. */
export type WorkspaceIconColor =
	"blue" | "violet" | "pink" | "red" | "orange" | "amber" | "green" | "teal";

/**
 * The icon the owner chose for a workspace.
 *
 * @see https://docs.squarecloud.app/en/api-reference/endpoint/workspace/update
 */
export interface APIWorkspaceIcon {
	name: WorkspaceIconName;
	color: WorkspaceIconColor;
}

/**
 * What the owner's plan offers the workspace members.
 *
 * @see https://docs.squarecloud.app/en/api-reference/endpoint/workspace/get
 */
export interface APIWorkspaceOwnerFeatures {
	/** Whether members can see network analytics. */
	network_analytics: boolean;
	/** Whether members can see the activity feed. */
	activity: boolean;
}

/**
 * A workspace, with its members and shared applications and databases.
 *
 * @see https://docs.squarecloud.app/en/api-reference/endpoint/workspace/get
 */
export interface APIWorkspace {
	id: WorkspaceId;
	/** The workspace name, 1 to 32 characters. */
	name: string;
	/** The user id of the workspace's owner. */
	owner: UserId;
	members: APIWorkspaceMember[];
	applications: APIWorkspaceApp[];
	/** The owner's databases shared with the workspace. */
	databases?: APIWorkspaceDatabase[];
	/** The workspace icon. It is absent when none was set. */
	icon?: APIWorkspaceIcon;
	/** When the workspace was created. */
	createdAt: ISODateString;
	/** What the owner's plan offers the members. Only `GET /v2/workspaces/{workspaceId}` sends it. */
	owner_features?: APIWorkspaceOwnerFeatures;
	/** Whether members need two-factor authentication on their account to use the workspace. It is absent when not required. */
	require_2fa?: boolean;
	/**
	 * Present when the workspace requires two-factor authentication and your
	 * account does not have it. `applications` and `databases` are then empty.
	 * Only `GET /v2/workspaces` sends it.
	 */
	locked?: "two_factor";
}

/** The response envelope that carries an {@link APIWorkspace}. */
export type APIWorkspacePayload = APIPayload<APIWorkspace>;
/** The response envelope that carries a list of {@link APIWorkspace}. It is empty when you have no workspaces. */
export type APIWorkspaceListPayload = APIPayload<APIWorkspace[]>;

/**
 * The new workspace, returned when you create one.
 *
 * @see https://docs.squarecloud.app/en/api-reference/endpoint/workspace/create
 */
export interface APIWorkspaceCreatedResponse {
	id: WorkspaceId;
	/** The workspace name. */
	name: string;
}

/** The response envelope that carries an {@link APIWorkspaceCreatedResponse}. */
export type APIWorkspaceCreatedPayload =
	APIPayload<APIWorkspaceCreatedResponse>;

/**
 * The workspace after a rename or an icon change.
 *
 * @see https://docs.squarecloud.app/en/api-reference/endpoint/workspace/update
 */
export interface APIWorkspaceUpdatedResponse {
	id: WorkspaceId;
	/** The workspace name. */
	name: string;
	/** The workspace icon, or `null` when the workspace has none. */
	icon: APIWorkspaceIcon | null;
	/** Whether members need two-factor authentication to use the workspace. */
	require_2fa?: boolean;
}

/** The response envelope that carries an {@link APIWorkspaceUpdatedResponse}. */
export type APIWorkspaceUpdatedPayload =
	APIPayload<APIWorkspaceUpdatedResponse>;

/**
 * An invite code that lets a workspace owner add you as a member.
 *
 * The code is a UUID v4 without hyphens, 32 hexadecimal characters, and it
 * is valid for 5 minutes. You can generate one every 5 minutes.
 *
 * @see https://docs.squarecloud.app/en/api-reference/endpoint/workspace/members/code
 */
export interface APIWorkspaceInviteCodeResponse {
	/** The invite code. Give it to the workspace owner. */
	code: string;
}

/** The response envelope that carries an {@link APIWorkspaceInviteCodeResponse}. */
export type APIWorkspaceInviteCodePayload =
	APIPayload<APIWorkspaceInviteCodeResponse>;
