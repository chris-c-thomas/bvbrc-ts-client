// Main client export
export {
	type AcceptFormat,
	BVBRCClient,
	type BVBRCClientConfig,
	type QueryLanguage,
	type QueryOptions,
} from "./client.js";
// Errors
export {
	ApiError,
	ClientNotInitialized,
	InvalidDataType,
	InvalidQueryLanguage,
	NotFound,
	Unauthorized,
} from "./errors.js";
// Permissions
export {
	mapPermission,
	Permission,
	type PermissionInput,
	type PermissionLabel,
	type PermissionOutput,
	solrPermsToObjects,
} from "./permissions.js";
// Query result
export { type PaginationMeta, QueryResult } from "./query-result.js";
// RQL Builder
export { RqlBuilder, rql } from "./rql-builder.js";

// Types - re-export from types module
export * from "./types/index.js";
