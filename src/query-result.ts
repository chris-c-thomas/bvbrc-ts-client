/**
 * Pagination metadata from Content-Range header
 */
export interface PaginationMeta {
	/** Starting index of this result set */
	start: number;
	/** Ending index of this result set */
	end: number;
	/** Total number of items matching the query */
	total: number;
}

/**
 * Wrapper class for query results with pagination metadata
 */
export class QueryResult<T> {
	/** Array of items returned by the query */
	public readonly items: T[];

	/** Starting index of this result set (0-based) */
	public readonly start: number;

	/** Ending index of this result set */
	public readonly end: number;

	/** Total number of items matching the query */
	public readonly total: number;

	constructor(items: T[], meta: Partial<PaginationMeta> = {}) {
		this.items = items;
		this.start = meta.start ?? 0;
		this.end = meta.end ?? items.length - 1;
		this.total = meta.total ?? items.length;
	}

	/**
	 * Number of items in this result set
	 */
	get length(): number {
		return this.items.length;
	}

	/**
	 * Whether there are more results available
	 */
	get hasMore(): boolean {
		return this.end < this.total - 1;
	}

	/**
	 * Parse Content-Range header to extract pagination metadata
	 * Format: "items 0-24/100" or "items 0-24/*"
	 */
	static parseContentRange(header: string | null): PaginationMeta | null {
		if (!header) return null;

		// Format: "items start-end/total" or "items start-end/*"
		const match = header.match(/^items\s+(\d+)-(\d+)\/(\d+|\*)$/);
		if (!match) return null;

		const start = parseInt(match[1] ?? "0", 10);
		const end = parseInt(match[2] ?? "0", 10);
		const totalStr = match[3] ?? "*";
		const total = totalStr === "*" ? -1 : parseInt(totalStr, 10);

		return { start, end, total };
	}
}
