import type { APIPayloadStatusOnly, WorkspaceId } from "../../common/v2";
import type {
	DatabaseResetType,
	DatabaseType,
} from "../../payloads/v2/database";

/**
 * Body of `POST /v2/databases`, which creates a database.
 *
 * Databases are available on the Standard, Pro and Enterprise plans, and you
 * can create one every 3 seconds.
 *
 * @see https://docs.squarecloud.app/en/api-reference/endpoint/databases/create
 */
export interface RESTPostAPIDatabaseJSONBody {
	/** The display name, 1 to 32 letters, numbers, spaces, hyphens or underscores. */
	name: string;
	/**
	 * The memory to allocate, as a whole number of MB, from the engine's
	 * minimum (512 for Redis, 1024 for the other engines) up to 32768. A
	 * fraction fails with 400 `INVALID_MEMORY`, and more than your plan has
	 * free fails with 400 `INSUFFICIENT_MEMORY`.
	 */
	memory: number;
	type: DatabaseType;
	/**
	 * The engine version, either the full version or a major or minor prefix
	 * such as `"8"`. See the Square Cloud docs for the versions each engine
	 * accepts. Any other version creates the engine's latest.
	 */
	version: string;
}

/**
 * Body of `PATCH /v2/databases/{databaseId}`, which renames a database or
 * changes its memory. Send at least one field, or the update fails with 400
 * `NO_UPDATE_DATA`.
 *
 * @see https://docs.squarecloud.app/en/api-reference/endpoint/databases/edit
 */
export interface RESTPatchAPIDatabaseJSONBody {
	/** The new display name, 1 to 32 letters, numbers, spaces, hyphens or underscores. */
	name?: string;
	/**
	 * The new memory, as a whole number of MB, from the engine's minimum (512
	 * for Redis, 1024 for the other engines) up to 32768. A fraction fails
	 * with 400 `INVALID_MEMORY`. A new size restarts PostgreSQL, MySQL and
	 * Redis, while MongoDB resizes without a restart.
	 */
	ram?: number;
}

/**
 * Query of `GET /v2/databases/status`, which lists the runtime stats of
 * every database you own. You can call it up to 15 times a minute.
 *
 * @see https://docs.squarecloud.app/en/api-reference/endpoint/databases/status-all
 */
export interface RESTGetAPIDatabaseStatusAllQuery {
	/**
	 * Lists the databases shared with this workspace instead. An unknown
	 * workspace fails with 404 `WORKSPACE_NOT_FOUND`.
	 */
	workspaceId?: WorkspaceId;
}

/**
 * Body of `POST /v2/databases/{databaseId}/credentials/reset`, which rotates
 * the password or the TLS certificate of a running database.
 *
 * @see https://docs.squarecloud.app/en/api-reference/endpoint/databases/credentials/reset
 */
export interface RESTPostAPIDatabaseCredentialsResetJSONBody {
	/** The credential to rotate. */
	reset: DatabaseResetType;
}

/**
 * Response of `POST /v2/databases/{databaseId}/start`. A refused start
 * answers 409 with a `code` such as `CONTAINER_ALREADY_STARTED`,
 * `RESTORE_IN_PROGRESS` or, when the reason is not known, `ACTION_FAILED`.
 * When the server that hosts the database did not answer, the call fails
 * with 503 `ACTION_FAILED` instead, and the database may have started anyway,
 * so check its status before you try again.
 *
 * @see https://docs.squarecloud.app/en/api-reference/endpoint/databases/start
 */
export type RESTPostAPIDatabaseStartResultPayload = APIPayloadStatusOnly;

/**
 * Response of `POST /v2/databases/{databaseId}/stop`. A refused stop
 * answers 409 with a `code` such as `CONTAINER_ALREADY_STOPPED`,
 * `RESTORE_IN_PROGRESS` or, when the reason is not known, `ACTION_FAILED`.
 * When the server that hosts the database did not answer, the call fails
 * with 503 `ACTION_FAILED` instead, and the database may have stopped anyway,
 * so check its status before you try again.
 *
 * @see https://docs.squarecloud.app/en/api-reference/endpoint/databases/stop
 */
export type RESTPostAPIDatabaseStopResultPayload = APIPayloadStatusOnly;

/**
 * Response of `DELETE /v2/databases/{databaseId}`. While a snapshot restore
 * or a version upgrade runs, the delete fails with 409 `RESTORE_IN_PROGRESS`
 * or `UPGRADE_IN_PROGRESS` and nothing is deleted.
 *
 * @see https://docs.squarecloud.app/en/api-reference/endpoint/databases/delete
 */
export type RESTDeleteAPIDatabaseResultPayload = APIPayloadStatusOnly;
