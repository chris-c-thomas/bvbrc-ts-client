/**
 * Permission levels for genome access control
 */
export enum Permission {
	READ = "read",
	WRITE = "write",
	UNCHANGED = "unchanged",
}

/**
 * Human-readable permission labels (from legacy client)
 */
export type PermissionLabel = "Can view" | "Can edit" | "Varies" | "r" | "w";

/**
 * Permission object for setting permissions
 */
export interface PermissionInput {
	user: string;
	permission: Permission | PermissionLabel;
}

/**
 * Permission object returned from API
 */
export interface PermissionOutput {
	user: string;
	perm: "Can view" | "Can edit";
}

/**
 * Map human-readable permission labels to API values
 */
export function mapPermission(perm: Permission | PermissionLabel): Permission {
	const mapping: Record<PermissionLabel, Permission> = {
		"Can view": Permission.READ,
		"Can edit": Permission.WRITE,
		Varies: Permission.UNCHANGED,
		r: Permission.READ,
		w: Permission.WRITE,
	};

	// If already a Permission enum value, return as-is
	if (Object.values(Permission).includes(perm as Permission)) {
		return perm as Permission;
	}

	return mapping[perm as PermissionLabel] ?? Permission.READ;
}

/**
 * Convert Solr permission fields to human-readable permission objects
 */
export function solrPermsToObjects(
	selection: Array<{ user_read?: string[]; user_write?: string[] }>,
): PermissionOutput[] {
	const permSets: PermissionOutput[][] = [];

	for (const sel of selection) {
		const readList = sel.user_read ?? [];
		const writeList = sel.user_write ?? [];

		const writeObjs: PermissionOutput[] = writeList.map((user) => ({
			user,
			perm: "Can edit" as const,
		}));

		const readObjs: PermissionOutput[] = readList
			.filter((user) => !writeList.includes(user))
			.map((user) => ({
				user,
				perm: "Can view" as const,
			}));

		permSets.push([...readObjs, ...writeObjs]);
	}

	return permSets.flat();
}
