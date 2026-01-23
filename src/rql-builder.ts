import type { DataTypeName, DataTypeRegistry } from "./types/index.js";

/**
 * Primitive value types that can be used in RQL queries
 */
type RqlValue = string | number | boolean;

/**
 * RQL Query Builder for constructing type-safe RQL queries
 *
 * @example
 * ```ts
 * const query = rql('genome')
 *   .eq('host_name', 'Human')
 *   .gt('genome_length', 1000000)
 *   .select(['genome_id', 'genome_name'])
 *   .limit(100)
 *   .toString();
 * // => "eq(host_name,Human)&gt(genome_length,1000000)&select(genome_id,genome_name)&limit(100)"
 * ```
 */
export class RqlBuilder<K extends DataTypeName> {
	private readonly collection: K;
	private readonly parts: string[] = [];

	constructor(collection: K) {
		this.collection = collection;
	}

	/**
	 * Get the collection name
	 */
	getCollection(): K {
		return this.collection;
	}

	/**
	 * Equality comparison: field == value
	 */
	eq<F extends keyof DataTypeRegistry[K] & string>(
		field: F,
		value: RqlValue,
	): this {
		this.parts.push(`eq(${field},${this.encodeValue(value)})`);
		return this;
	}

	/**
	 * Not equal: field != value
	 */
	ne<F extends keyof DataTypeRegistry[K] & string>(
		field: F,
		value: RqlValue,
	): this {
		this.parts.push(`ne(${field},${this.encodeValue(value)})`);
		return this;
	}

	/**
	 * Greater than: field > value
	 */
	gt<F extends keyof DataTypeRegistry[K] & string>(
		field: F,
		value: number,
	): this {
		this.parts.push(`gt(${field},${value})`);
		return this;
	}

	/**
	 * Greater than or equal: field >= value
	 */
	ge<F extends keyof DataTypeRegistry[K] & string>(
		field: F,
		value: number,
	): this {
		this.parts.push(`ge(${field},${value})`);
		return this;
	}

	/**
	 * Less than: field < value
	 */
	lt<F extends keyof DataTypeRegistry[K] & string>(
		field: F,
		value: number,
	): this {
		this.parts.push(`lt(${field},${value})`);
		return this;
	}

	/**
	 * Less than or equal: field <= value
	 */
	le<F extends keyof DataTypeRegistry[K] & string>(
		field: F,
		value: number,
	): this {
		this.parts.push(`le(${field},${value})`);
		return this;
	}

	/**
	 * Field value in array of values
	 */
	in<F extends keyof DataTypeRegistry[K] & string>(
		field: F,
		values: RqlValue[],
	): this {
		const encoded = values.map((v) => this.encodeValue(v)).join(",");
		this.parts.push(`in(${field},(${encoded}))`);
		return this;
	}

	/**
	 * Full-text keyword search
	 */
	keyword(text: string): this {
		this.parts.push(`keyword(${this.encodeValue(text)})`);
		return this;
	}

	/**
	 * Pattern matching with wildcards
	 */
	like<F extends keyof DataTypeRegistry[K] & string>(
		field: F,
		pattern: string,
	): this {
		this.parts.push(`like(${field},${this.encodeValue(pattern)})`);
		return this;
	}

	/**
	 * Logical AND of multiple conditions
	 */
	and(...conditions: string[]): this {
		if (conditions.length > 0) {
			this.parts.push(`and(${conditions.join(",")})`);
		}
		return this;
	}

	/**
	 * Logical OR of multiple conditions
	 */
	or(...conditions: string[]): this {
		if (conditions.length > 0) {
			this.parts.push(`or(${conditions.join(",")})`);
		}
		return this;
	}

	/**
	 * Select specific fields to return
	 */
	select<F extends keyof DataTypeRegistry[K] & string>(fields: F[]): this {
		this.parts.push(`select(${fields.join(",")})`);
		return this;
	}

	/**
	 * Sort results by field(s)
	 * Prefix with + for ascending (default) or - for descending
	 */
	sort(fields: string[]): this {
		this.parts.push(`sort(${fields.join(",")})`);
		return this;
	}

	/**
	 * Limit number of results
	 */
	limit(count: number, offset = 0): this {
		if (offset > 0) {
			this.parts.push(`limit(${count},${offset})`);
		} else {
			this.parts.push(`limit(${count})`);
		}
		return this;
	}

	/**
	 * Facet on a field
	 */
	facet<F extends keyof DataTypeRegistry[K] & string>(
		fields: F[],
		options?: { mincount?: number; limit?: number },
	): this {
		let facetStr = `facet((${fields.join(",")})`;
		if (options?.mincount !== undefined) {
			facetStr += `,(mincount,${options.mincount})`;
		}
		if (options?.limit !== undefined) {
			facetStr += `,(limit,${options.limit})`;
		}
		facetStr += ")";
		this.parts.push(facetStr);
		return this;
	}

	/**
	 * Add a raw RQL expression
	 */
	raw(expression: string): this {
		this.parts.push(expression);
		return this;
	}

	/**
	 * Reference a GenomeGroup by workspace path
	 */
	genomeGroup(path: string): this {
		this.parts.push(`GenomeGroup(${this.encodeValue(path)})`);
		return this;
	}

	/**
	 * Reference a FeatureGroup by workspace path
	 */
	featureGroup(path: string): this {
		this.parts.push(`FeatureGroup(${this.encodeValue(path)})`);
		return this;
	}

	/**
	 * Convert the query to an RQL string
	 */
	toString(): string {
		return this.parts.join("&");
	}

	/**
	 * Encode a value for RQL (handle special characters)
	 */
	private encodeValue(value: RqlValue): string {
		if (typeof value === "string") {
			// Encode special RQL characters
			if (/[(),&|=<>!*]/.test(value) || value.includes(" ")) {
				return encodeURIComponent(value);
			}
			return value;
		}
		return String(value);
	}
}

/**
 * Create a new RQL query builder for a specific collection
 */
export function rql<K extends DataTypeName>(collection: K): RqlBuilder<K> {
	return new RqlBuilder(collection);
}
