import {
	ApiError,
	ClientNotInitialized,
	InvalidDataType,
	InvalidQueryLanguage,
	NotFound,
	Unauthorized,
} from "./errors.js";
import {
	mapPermission,
	type PermissionInput,
	solrPermsToObjects,
} from "./permissions.js";
import { QueryResult } from "./query-result.js";
import type { RqlBuilder } from "./rql-builder.js";
import type { DataTypeName, DataTypeRegistry } from "./types/index.js";
import { DATA_TYPES } from "./types/index.js";

/**
 * Query language options
 */
export type QueryLanguage = "rql" | "solr";

/**
 * Response format options
 */
export type AcceptFormat =
	| "application/json"
	| "application/solr+json"
	| "text/csv"
	| "text/tsv"
	| "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
	| "application/dna+fasta"
	| "application/protein+fasta"
	| "application/gff";

/**
 * Query options for the query method
 */
export interface QueryOptions {
	/** Query language: 'rql' (default) or 'solr' */
	queryLang?: QueryLanguage;
	/** Maximum number of results to return */
	limit?: number;
	/** Starting offset for pagination */
	start?: number;
	/** Fields to select/return */
	select?: string[];
	/** Response format (defaults to 'application/json') */
	accept?: AcceptFormat;
	/** Set to true to bypass the 25000 row limit */
	download?: boolean;
}

/**
 * Configuration for BVBRCClient
 */
export interface BVBRCClientConfig {
	/** Base URL of the BV-BRC API (default: https://www.bv-brc.org/api) */
	baseUrl?: string;
	/** Authorization token for authenticated requests */
	token?: string;
}

/**
 * Default API base URL
 */
const DEFAULT_BASE_URL = "https://www.bv-brc.org/api";

/**
 * Maximum query length before switching to POST
 */
const MAX_GET_QUERY_LENGTH = 2000;

/**
 * Default row limit imposed by the API
 */
const DEFAULT_API_LIMIT = 25000;

/**
 * BV-BRC Data API Client
 *
 * A modern, strictly-typed TypeScript SDK for the BV-BRC Data API.
 * Supports both RQL and Solr query syntaxes with full type inference.
 *
 * @example
 * ```ts
 * import { BVBRCClient } from 'bvbrc-ts-client';
 *
 * const client = new BVBRCClient();
 *
 * // Query genomes
 * const result = await client.query('genome', 'eq(host_name,Human)', { limit: 10 });
 * console.log(result.items);
 *
 * // Get a specific genome
 * const genome = await client.get('genome', '83332.12');
 * console.log(genome.genome_name);
 * ```
 */
export class BVBRCClient {
	private baseUrl: string = DEFAULT_BASE_URL;
	private token?: string;
	private initialized: boolean;

	constructor(config: BVBRCClientConfig = {}) {
		this.initialized = false;

		if (config.baseUrl) {
			this.init(config.baseUrl, config.token);
		} else {
			// Use default URL
			this.token = config.token;
			this.initialized = true;
		}
	}

	/**
	 * Initialize or reinitialize the client with a new endpoint
	 */
	init(endpoint: string, token?: string): void {
		if (!endpoint) {
			throw new Error("Must provide endpoint to initialize client");
		}

		// Remove trailing slash if present
		this.baseUrl = endpoint.endsWith("/") ? endpoint.slice(0, -1) : endpoint;

		this.token = token;
		this.initialized = true;
	}

	/**
	 * Set or update the authorization token
	 */
	setToken(token: string): void {
		this.token = token;
	}

	/**
	 * Check if the client is initialized
	 */
	private checkInitialization(): void {
		if (!this.initialized) {
			throw new ClientNotInitialized();
		}
	}

	/**
	 * Validate that a data type is valid
	 */
	private validateDataType(dataType: string): asserts dataType is DataTypeName {
		if (!DATA_TYPES.includes(dataType as DataTypeName)) {
			throw new InvalidDataType(`Invalid Data Type: ${dataType}`);
		}
	}

	/**
	 * Build request headers
	 */
	private buildHeaders(options: {
		accept?: AcceptFormat;
		contentType?: string;
		download?: boolean;
	}): HeadersInit {
		const headers: Record<string, string> = {
			Accept: options.accept ?? "application/json",
		};

		if (this.token) {
			headers.Authorization = this.token;
		}

		if (options.contentType) {
			headers["Content-Type"] = options.contentType;
		}

		if (options.download) {
			headers.Download = "true";
		}

		return headers;
	}

	/**
	 * Get a single record by ID
	 *
	 * @param dataType - The collection to query
	 * @param id - The unique identifier of the record
	 * @returns The record if found
	 * @throws {NotFound} If the record is not found
	 * @throws {InvalidDataType} If the data type is invalid
	 */
	async get<K extends DataTypeName>(
		dataType: K,
		id: string,
	): Promise<DataTypeRegistry[K]> {
		this.checkInitialization();
		this.validateDataType(dataType);

		const response = await fetch(
			`${this.baseUrl}/${dataType}/${encodeURIComponent(id)}`,
			{
				method: "GET",
				headers: this.buildHeaders({ accept: "application/json" }),
			},
		);

		if (!response.ok) {
			if (response.status === 404) {
				throw new NotFound(`${dataType} ${id} not found`);
			}
			throw new ApiError(response.status, response.statusText);
		}

		return response.json() as Promise<DataTypeRegistry[K]>;
	}

	/**
	 * Query a collection with RQL or Solr syntax
	 *
	 * @param dataType - The collection to query
	 * @param query - The query string (RQL or Solr syntax)
	 * @param options - Query options
	 * @returns QueryResult containing items and pagination metadata
	 */
	async query<K extends DataTypeName>(
		dataType: K,
		query: string | RqlBuilder<K>,
		options: QueryOptions = {},
	): Promise<QueryResult<DataTypeRegistry[K]>> {
		this.checkInitialization();
		this.validateDataType(dataType);

		const queryLang = options.queryLang ?? "rql";
		if (!["rql", "solr"].includes(queryLang)) {
			throw new InvalidQueryLanguage(
				`${queryLang} is not a valid query language. Must be 'rql' or 'solr'`,
			);
		}

		// Convert RqlBuilder to string if needed
		const queryString = typeof query === "string" ? query : query.toString();

		// Build the query body
		let body: string;
		let contentType: string;

		if (queryLang === "solr") {
			contentType = "application/solrquery+x-www-form-urlencoded";
			body = `q=${queryString}`;

			if (options.limit !== undefined) {
				body += `&rows=${options.limit}&start=${options.start ?? 0}`;
			}

			if (options.select?.length) {
				body += `&fl=${options.select.join(",")}`;
			}
		} else {
			contentType = "application/rqlquery+x-www-form-urlencoded";
			body = queryString;

			if (options.limit !== undefined) {
				body += `&limit(${options.limit},${options.start ?? 0})`;
			}

			if (options.select?.length) {
				body += `&select(${options.select.join(",")})`;
			}
		}

		// Determine if we should use Download header
		const shouldDownload =
			options.download === true ||
			(options.limit !== undefined && options.limit > DEFAULT_API_LIMIT);

		const url = `${this.baseUrl}/${dataType}/`;
		const accept = options.accept ?? "application/json";

		let response: Response;

		// Use GET for small queries, POST for larger ones
		if (body.length < MAX_GET_QUERY_LENGTH) {
			response = await fetch(`${url}?${body}`, {
				method: "GET",
				headers: this.buildHeaders({
					accept,
					contentType,
					download: shouldDownload,
				}),
			});
		} else {
			response = await fetch(url, {
				method: "POST",
				headers: this.buildHeaders({
					accept,
					contentType,
					download: shouldDownload,
				}),
				body,
			});
		}

		if (!response.ok) {
			throw new ApiError(response.status, response.statusText);
		}

		// Handle different response formats
		if (accept === "application/solr+json") {
			return response.json();
		}

		if (accept === "application/json") {
			// Parse Content-Range header for pagination
			const contentRange = response.headers.get("Content-Range");
			const meta = QueryResult.parseContentRange(contentRange);

			const items = (await response.json()) as DataTypeRegistry[K][];

			return new QueryResult(items, meta ?? undefined);
		}

		// For other formats, return as text wrapped in QueryResult
		const text = await response.text();
		return new QueryResult([text] as unknown as DataTypeRegistry[K][], {
			total: 1,
		});
	}

	/**
	 * Get the Solr schema for a data type
	 *
	 * @param dataType - The collection to get the schema for
	 * @returns The Solr schema definition
	 */
	async getSchema<K extends DataTypeName>(dataType: K): Promise<unknown> {
		this.checkInitialization();
		this.validateDataType(dataType);

		const response = await fetch(`${this.baseUrl}/${dataType}/schema`, {
			method: "GET",
			headers: this.buildHeaders({ accept: "application/json" }),
		});

		if (!response.ok) {
			throw new ApiError(response.status, response.statusText);
		}

		return response.json();
	}

	/**
	 * Set permissions on genome(s)
	 *
	 * @param ids - Genome ID(s) to set permissions on
	 * @param permissions - Array of permission objects
	 * @returns The API response
	 */
	async setGenomePermissions(
		ids: string | string[],
		permissions: PermissionInput[],
	): Promise<unknown> {
		this.checkInitialization();

		if (!this.token) {
			throw new Unauthorized(
				"Missing token. Authorization required for setGenomePermissions",
			);
		}

		if (!ids || !permissions) {
			throw new Error("setGenomePermissions expects id and permissions");
		}

		const data = permissions.map((p) => ({
			user: p.user,
			permission: mapPermission(p.permission),
		}));

		const idArray = Array.isArray(ids) ? ids : [ids];

		const response = await fetch(
			`${this.baseUrl}/permissions/genome/${idArray.join(",")}`,
			{
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Accept: "application/json",
					Authorization: this.token,
				},
				body: JSON.stringify(data),
			},
		);

		if (!response.ok) {
			throw new ApiError(response.status, response.statusText);
		}

		return response.json();
	}

	/**
	 * Convert Solr permission fields to human-readable objects
	 */
	solrPermsToObjects = solrPermsToObjects;

	// ============================================================
	// Convenience Methods for Common Data Types
	// ============================================================

	// --- Genome ---

	async getGenome(id: string) {
		return this.get("genome", id);
	}

	async queryGenomes(
		query: string | RqlBuilder<"genome">,
		options?: QueryOptions,
	) {
		return this.query("genome", query, options);
	}

	// --- Genome Feature ---

	async getGenomeFeature(id: string) {
		return this.get("genome_feature", id);
	}

	async queryGenomeFeatures(
		query: string | RqlBuilder<"genome_feature">,
		options?: QueryOptions,
	) {
		return this.query("genome_feature", query, options);
	}

	/**
	 * Get features for a genome or array of genomes
	 */
	async getGenomeFeatures(
		genomeIds: string | string[],
		options?: QueryOptions,
	) {
		const ids = Array.isArray(genomeIds) ? genomeIds : [genomeIds];
		return this.queryGenomeFeatures(
			`in(genome_id,(${ids.join(",")}))`,
			options,
		);
	}

	/**
	 * Query genomes with a query, then get features for the matching genomes
	 */
	async getGenomeFeaturesByQuery(
		genomeQuery: string,
		featureFilter = "",
		options: QueryOptions & { genomeLimit?: number } = {},
	) {
		const { genomeLimit = 500, ...queryOptions } = options;

		if (queryOptions.queryLang && queryOptions.queryLang !== "rql") {
			throw new InvalidQueryLanguage(
				"getGenomeFeaturesByQuery currently only works with RQL queries",
			);
		}

		const genomeResult = await this.queryGenomes(genomeQuery, {
			select: ["genome_id"],
			limit: genomeLimit,
		});

		const genomeIds = genomeResult.items
			.map((g) => g.genome_id)
			.filter((id): id is string => id !== undefined);

		let query = `in(genome_id,(${genomeIds.join(",")}))`;
		if (featureFilter) {
			query += `&${featureFilter}`;
		}

		return this.queryGenomeFeatures(query, queryOptions);
	}

	// --- Genome Sequence ---

	async getGenomeSequence(id: string) {
		return this.get("genome_sequence", id);
	}

	async queryGenomeSequences(
		query: string | RqlBuilder<"genome_sequence">,
		options?: QueryOptions,
	) {
		return this.query("genome_sequence", query, options);
	}

	async getGenomeSequences(
		genomeIds: string | string[],
		options?: QueryOptions,
	) {
		const ids = Array.isArray(genomeIds) ? genomeIds : [genomeIds];
		return this.queryGenomeSequences(
			`in(genome_id,(${ids.join(",")}))`,
			options,
		);
	}

	// --- Feature Sequence ---

	async getFeatureSequence(id: string) {
		return this.get("feature_sequence", id);
	}

	async queryFeatureSequences(
		query: string | RqlBuilder<"feature_sequence">,
		options?: QueryOptions,
	) {
		return this.query("feature_sequence", query, options);
	}

	// --- Gene Ontology Ref ---

	async getGeneOntologyRef(id: string) {
		return this.get("gene_ontology_ref", id);
	}

	async queryGeneOntologyRefs(
		query: string | RqlBuilder<"gene_ontology_ref">,
		options?: QueryOptions,
	) {
		return this.query("gene_ontology_ref", query, options);
	}

	// --- Specialty Gene ---

	async getSpecialtyGene(id: string) {
		return this.get("sp_gene", id);
	}

	async querySpecialtyGenes(
		query: string | RqlBuilder<"sp_gene">,
		options?: QueryOptions,
	) {
		return this.query("sp_gene", query, options);
	}

	// --- Antibiotic ---

	async getAntibiotic(id: string) {
		return this.get("antibiotics", id);
	}

	async queryAntibiotics(
		query: string | RqlBuilder<"antibiotics">,
		options?: QueryOptions,
	) {
		return this.query("antibiotics", query, options);
	}

	// --- Genome AMR ---

	async getGenomeAMR(id: string) {
		return this.get("genome_amr", id);
	}

	async queryGenomeAMRs(
		query: string | RqlBuilder<"genome_amr">,
		options?: QueryOptions,
	) {
		return this.query("genome_amr", query, options);
	}

	// --- ID Ref ---

	async getIDRef(id: string) {
		return this.get("id_ref", id);
	}

	async queryIDRefs(
		query: string | RqlBuilder<"id_ref">,
		options?: QueryOptions,
	) {
		return this.query("id_ref", query, options);
	}

	// --- Misc NIAID SGC ---

	async getMiscNIAIDSGC(id: string) {
		return this.get("misc_niaid_sgc", id);
	}

	async queryMiscNIAIDSGCs(
		query: string | RqlBuilder<"misc_niaid_sgc">,
		options?: QueryOptions,
	) {
		return this.query("misc_niaid_sgc", query, options);
	}

	// --- Pathway ---

	async getPathway(id: string) {
		return this.get("pathway", id);
	}

	async queryPathways(
		query: string | RqlBuilder<"pathway">,
		options?: QueryOptions,
	) {
		return this.query("pathway", query, options);
	}

	// --- Pathway Ref ---

	async getPathwayRef(id: string) {
		return this.get("pathway_ref", id);
	}

	async queryPathwayRefs(
		query: string | RqlBuilder<"pathway_ref">,
		options?: QueryOptions,
	) {
		return this.query("pathway_ref", query, options);
	}

	// --- PPI ---

	async getPPI(id: string) {
		return this.get("ppi", id);
	}

	async queryPPIs(query: string | RqlBuilder<"ppi">, options?: QueryOptions) {
		return this.query("ppi", query, options);
	}

	// --- Protein Family Ref ---

	async getProteinFamilyRef(id: string) {
		return this.get("protein_family_ref", id);
	}

	async queryProteinFamilyRefs(
		query: string | RqlBuilder<"protein_family_ref">,
		options?: QueryOptions,
	) {
		return this.query("protein_family_ref", query, options);
	}

	// --- Specialty Gene Evidence ---

	async getSpecialtyGeneEvidence(id: string) {
		return this.get("sp_gene_evidence", id);
	}

	async querySpecialtyGeneEvidences(
		query: string | RqlBuilder<"sp_gene_evidence">,
		options?: QueryOptions,
	) {
		return this.query("sp_gene_evidence", query, options);
	}

	// --- Specialty Gene Ref ---

	async getSpecialtyGeneRef(id: string) {
		return this.get("sp_gene_ref", id);
	}

	async querySpecialtyGeneRefs(
		query: string | RqlBuilder<"sp_gene_ref">,
		options?: QueryOptions,
	) {
		return this.query("sp_gene_ref", query, options);
	}

	// --- Subsystem ---

	async getSubsystem(id: string) {
		return this.get("subsystem", id);
	}

	async querySubsystems(
		query: string | RqlBuilder<"subsystem">,
		options?: QueryOptions,
	) {
		return this.query("subsystem", query, options);
	}

	// --- Subsystem Ref ---

	async getSubsystemRef(id: string) {
		return this.get("subsystem_ref", id);
	}

	async querySubsystemRefs(
		query: string | RqlBuilder<"subsystem_ref">,
		options?: QueryOptions,
	) {
		return this.query("subsystem_ref", query, options);
	}

	// --- Taxonomy ---

	async getTaxonomy(id: string) {
		return this.get("taxonomy", id);
	}

	async queryTaxonomys(
		query: string | RqlBuilder<"taxonomy">,
		options?: QueryOptions,
	) {
		return this.query("taxonomy", query, options);
	}

	// --- Transcriptomics Experiment ---

	async getTranscriptomicsExperiment(id: string) {
		return this.get("transcriptomics_experiment", id);
	}

	async queryTranscriptomicsExperiments(
		query: string | RqlBuilder<"transcriptomics_experiment">,
		options?: QueryOptions,
	) {
		return this.query("transcriptomics_experiment", query, options);
	}

	// --- Transcriptomics Gene ---

	async getTranscriptomicsGene(id: string) {
		return this.get("transcriptomics_gene", id);
	}

	async queryTranscriptomicsGenes(
		query: string | RqlBuilder<"transcriptomics_gene">,
		options?: QueryOptions,
	) {
		return this.query("transcriptomics_gene", query, options);
	}

	// --- Transcriptomics Sample ---

	async getTranscriptomicsSample(id: string) {
		return this.get("transcriptomics_sample", id);
	}

	async queryTranscriptomicsSamples(
		query: string | RqlBuilder<"transcriptomics_sample">,
		options?: QueryOptions,
	) {
		return this.query("transcriptomics_sample", query, options);
	}

	// --- Epitope ---

	async getEpitope(id: string) {
		return this.get("epitope", id);
	}

	async queryEpitopes(
		query: string | RqlBuilder<"epitope">,
		options?: QueryOptions,
	) {
		return this.query("epitope", query, options);
	}

	// --- Epitope Assay ---

	async getEpitopeAssay(id: string) {
		return this.get("epitope_assay", id);
	}

	async queryEpitopeAssays(
		query: string | RqlBuilder<"epitope_assay">,
		options?: QueryOptions,
	) {
		return this.query("epitope_assay", query, options);
	}

	// --- Surveillance ---

	async getSurveillance(id: string) {
		return this.get("surveillance", id);
	}

	async querySurveillance(
		query: string | RqlBuilder<"surveillance">,
		options?: QueryOptions,
	) {
		return this.query("surveillance", query, options);
	}

	// --- Serology ---

	async getSerology(id: string) {
		return this.get("serology", id);
	}

	async querySerology(
		query: string | RqlBuilder<"serology">,
		options?: QueryOptions,
	) {
		return this.query("serology", query, options);
	}

	// --- Protein Structure ---

	async getProteinStructure(id: string) {
		return this.get("protein_structure", id);
	}

	async queryProteinStructures(
		query: string | RqlBuilder<"protein_structure">,
		options?: QueryOptions,
	) {
		return this.query("protein_structure", query, options);
	}

	// --- Strain ---

	async getStrain(id: string) {
		return this.get("strain", id);
	}

	async queryStrains(
		query: string | RqlBuilder<"strain">,
		options?: QueryOptions,
	) {
		return this.query("strain", query, options);
	}
}
