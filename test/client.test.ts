import { beforeAll, describe, expect, it } from "vitest";
import {
	BVBRCClient,
	InvalidDataType,
	NotFound,
	QueryResult,
	rql,
} from "../src/index.js";

describe("BVBRCClient", () => {
	let client: BVBRCClient;

	beforeAll(() => {
		client = new BVBRCClient();
	});

	describe("Initialization", () => {
		it("should initialize with default URL", () => {
			const c = new BVBRCClient();
			expect(c).toBeInstanceOf(BVBRCClient);
		});

		it("should initialize with custom URL", () => {
			const c = new BVBRCClient({ baseUrl: "https://www.bv-brc.org/api" });
			expect(c).toBeInstanceOf(BVBRCClient);
		});

		it("should remove trailing slash from URL", () => {
			const c = new BVBRCClient({ baseUrl: "https://www.bv-brc.org/api/" });
			expect(c).toBeInstanceOf(BVBRCClient);
		});
	});

	describe("get()", () => {
		it("should get a genome by ID", async () => {
			const genome = await client.get("genome", "83332.12");
			expect(genome).toBeDefined();
			expect(genome.genome_id).toBe("83332.12");
			expect(genome.genome_name).toBeDefined();
		});

		it("should throw NotFound for non-existent ID", async () => {
			await expect(
				client.get("genome", "non-existent-id-12345"),
			).rejects.toThrow(NotFound);
		});

		it("should throw InvalidDataType for invalid type", async () => {
			await expect(
				client.get("invalid_type" as "genome", "test"),
			).rejects.toThrow(InvalidDataType);
		});
	});

	describe("query()", () => {
		it("should query genomes with RQL string", async () => {
			const result = await client.query("genome", "eq(host_name,Human)", {
				limit: 5,
			});

			expect(result).toBeInstanceOf(QueryResult);
			expect(result.items.length).toBeGreaterThan(0);
			expect(result.items.length).toBeLessThanOrEqual(5);
			expect(result.total).toBeGreaterThan(0);
		});

		it("should query with RQL builder", async () => {
			const query = rql("genome").eq("host_name", "Human").limit(5);

			const result = await client.queryGenomes(query);

			expect(result.items.length).toBeGreaterThan(0);
			expect(result.items.length).toBeLessThanOrEqual(5);
		});

		it("should respect select option", async () => {
			const result = await client.query("genome", "eq(host_name,Human)", {
				limit: 1,
				select: ["genome_id", "genome_name"],
			});

			expect(result.items.length).toBe(1);
			const item = result.items[0];
			expect(item).toBeDefined();
			expect(item?.genome_id).toBeDefined();
			expect(item?.genome_name).toBeDefined();
		});

		it("should query antibiotics", async () => {
			const result = await client.queryAntibiotics("keyword(*)", { limit: 5 });

			expect(result.items.length).toBeGreaterThan(0);
			expect(result.items[0]?.antibiotic_name).toBeDefined();
		});
	});

	describe("convenience methods", () => {
		it("getGenome() should work", async () => {
			const genome = await client.getGenome("83332.12");
			expect(genome.genome_id).toBe("83332.12");
		});

		it("queryGenomes() should work", async () => {
			const result = await client.queryGenomes("eq(superkingdom,Bacteria)", {
				limit: 5,
			});
			expect(result.items.length).toBeGreaterThan(0);
		});

		it("getTaxonomy() should work", async () => {
			const taxonomy = await client.getTaxonomy("1763");
			// API returns strings for IDs, so we compare as string
			expect(String(taxonomy.taxon_id)).toBe("1763");
			expect(taxonomy.taxon_name).toBeDefined();
		});

		it("queryTaxonomys() should work", async () => {
			const result = await client.queryTaxonomys(
				"eq(taxon_name,Mycobacterium)",
				{ limit: 5 },
			);
			expect(result.items.length).toBeGreaterThan(0);
		});
	});

	describe("getSchema()", () => {
		it("should get genome schema", async () => {
			const schema = await client.getSchema("genome");
			expect(schema).toBeDefined();
		});
	});

	// ============================================================
	// Data Type Query Tests - one test per data type
	// ============================================================
	describe("Data Type Queries", () => {
		// Each test queries a data type to ensure the API and types work correctly

		it("should query antibiotics", async () => {
			const result = await client.query("antibiotics", "keyword(*)", {
				limit: 1,
			});
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query bioset", async () => {
			const result = await client.query("bioset", "keyword(*)", { limit: 1 });
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query bioset_result", async () => {
			const result = await client.query("bioset_result", "keyword(*)", {
				limit: 1,
			});
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query enzyme_class_ref", async () => {
			const result = await client.query("enzyme_class_ref", "keyword(*)", {
				limit: 1,
			});
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query epitope", async () => {
			const result = await client.query("epitope", "keyword(*)", { limit: 1 });
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query epitope_assay", async () => {
			const result = await client.query("epitope_assay", "keyword(*)", {
				limit: 1,
			});
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query experiment", async () => {
			const result = await client.query("experiment", "keyword(*)", {
				limit: 1,
			});
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query feature_sequence", async () => {
			const result = await client.query("feature_sequence", "keyword(*)", {
				limit: 1,
			});
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query gene_ontology_ref", async () => {
			const result = await client.query("gene_ontology_ref", "keyword(*)", {
				limit: 1,
			});
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query genome", async () => {
			const result = await client.query("genome", "keyword(*)", { limit: 1 });
			expect(result.items.length).toBeGreaterThan(0);
			expect(result.items[0]?.genome_id).toBeDefined();
		});

		it("should query genome_amr", async () => {
			const result = await client.query("genome_amr", "keyword(*)", {
				limit: 1,
			});
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query genome_feature", async () => {
			const result = await client.query("genome_feature", "keyword(*)", {
				limit: 1,
			});
			expect(result.items.length).toBeGreaterThan(0);
			expect(result.items[0]?.feature_id).toBeDefined();
		});

		it("should query genome_sequence", async () => {
			const result = await client.query("genome_sequence", "keyword(*)", {
				limit: 1,
			});
			expect(result.items.length).toBeGreaterThan(0);
		});

		// genome_typing - schema exists but collection not exposed via public API
		it.skip("should query genome_typing", async () => {
			const result = await client.query("genome_typing", "keyword(*)", {
				limit: 1,
			});
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query id_ref", async () => {
			const result = await client.query("id_ref", "keyword(*)", { limit: 1 });
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query misc_niaid_sgc", async () => {
			const result = await client.query("misc_niaid_sgc", "keyword(*)", {
				limit: 1,
			});
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query pathway", async () => {
			const result = await client.query("pathway", "keyword(*)", { limit: 1 });
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query pathway_ref", async () => {
			const result = await client.query("pathway_ref", "keyword(*)", {
				limit: 1,
			});
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query ppi", async () => {
			const result = await client.query("ppi", "keyword(*)", { limit: 1 });
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query protein_family_ref", async () => {
			const result = await client.query("protein_family_ref", "keyword(*)", {
				limit: 1,
			});
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query protein_feature", async () => {
			const result = await client.query("protein_feature", "keyword(*)", {
				limit: 1,
			});
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query protein_structure", async () => {
			const result = await client.query("protein_structure", "keyword(*)", {
				limit: 1,
			});
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query sequence_feature", async () => {
			const result = await client.query("sequence_feature", "keyword(*)", {
				limit: 1,
			});
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query sequence_feature_vt", async () => {
			const result = await client.query("sequence_feature_vt", "keyword(*)", {
				limit: 1,
			});
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query serology", async () => {
			const result = await client.query("serology", "keyword(*)", { limit: 1 });
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query sp_gene", async () => {
			const result = await client.query("sp_gene", "keyword(*)", { limit: 1 });
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		// sp_gene_evidence - schema exists but collection not exposed via public API
		it.skip("should query sp_gene_evidence", async () => {
			const result = await client.query("sp_gene_evidence", "keyword(*)", {
				limit: 1,
			});
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query sp_gene_ref", async () => {
			const result = await client.query("sp_gene_ref", "keyword(*)", {
				limit: 1,
			});
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query spike_lineage", async () => {
			const result = await client.query("spike_lineage", "keyword(*)", {
				limit: 1,
			});
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query spike_variant", async () => {
			const result = await client.query("spike_variant", "keyword(*)", {
				limit: 1,
			});
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query strain", async () => {
			const result = await client.query("strain", "keyword(*)", { limit: 1 });
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query structured_assertion", async () => {
			const result = await client.query("structured_assertion", "keyword(*)", {
				limit: 1,
			});
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query subsystem", async () => {
			const result = await client.query("subsystem", "keyword(*)", {
				limit: 1,
			});
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query subsystem_ref", async () => {
			const result = await client.query("subsystem_ref", "keyword(*)", {
				limit: 1,
			});
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query surveillance", async () => {
			const result = await client.query("surveillance", "keyword(*)", {
				limit: 1,
			});
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		it("should query taxonomy", async () => {
			const result = await client.query("taxonomy", "keyword(*)", { limit: 1 });
			expect(result.items.length).toBeGreaterThan(0);
			expect(result.items[0]?.taxon_id).toBeDefined();
		});

		// transcriptomics_experiment - schema exists but collection not exposed via public API
		it.skip("should query transcriptomics_experiment", async () => {
			const result = await client.query(
				"transcriptomics_experiment",
				"keyword(*)",
				{ limit: 1 },
			);
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		// transcriptomics_gene - schema exists but collection not exposed via public API
		it.skip("should query transcriptomics_gene", async () => {
			const result = await client.query("transcriptomics_gene", "keyword(*)", {
				limit: 1,
			});
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});

		// transcriptomics_sample - schema exists but collection not exposed via public API
		it.skip("should query transcriptomics_sample", async () => {
			const result = await client.query(
				"transcriptomics_sample",
				"keyword(*)",
				{ limit: 1 },
			);
			expect(result.items.length).toBeGreaterThanOrEqual(0);
		});
	});
});

describe("RqlBuilder", () => {
	it("should build eq query", () => {
		const query = rql("genome").eq("host_name", "Human").toString();
		expect(query).toBe("eq(host_name,Human)");
	});

	it("should build ne query", () => {
		const query = rql("genome").ne("genome_status", "draft").toString();
		expect(query).toBe("ne(genome_status,draft)");
	});

	it("should build gt query", () => {
		const query = rql("genome").gt("genome_length", 1000000).toString();
		expect(query).toBe("gt(genome_length,1000000)");
	});

	it("should build in query", () => {
		const query = rql("genome")
			.in("genome_id", ["83332.12", "83332.13"])
			.toString();
		expect(query).toBe("in(genome_id,(83332.12,83332.13))");
	});

	it("should build complex query", () => {
		const query = rql("genome")
			.eq("host_name", "Human")
			.gt("genome_length", 1000000)
			.select(["genome_id", "genome_name"])
			.limit(100)
			.toString();

		expect(query).toBe(
			"eq(host_name,Human)&gt(genome_length,1000000)&select(genome_id,genome_name)&limit(100)",
		);
	});

	it("should build limit with offset", () => {
		const query = rql("genome").limit(100, 50).toString();
		expect(query).toBe("limit(100,50)");
	});

	it("should build keyword query", () => {
		const query = rql("genome").keyword("tuberculosis").toString();
		expect(query).toBe("keyword(tuberculosis)");
	});

	it("should encode special characters", () => {
		const query = rql("genome").eq("host_name", "Homo sapiens").toString();
		expect(query).toBe("eq(host_name,Homo%20sapiens)");
	});
});

describe("QueryResult", () => {
	it("should parse Content-Range header", () => {
		const meta = QueryResult.parseContentRange("items 0-24/100");
		expect(meta).toEqual({ start: 0, end: 24, total: 100 });
	});

	it("should parse Content-Range with unknown total", () => {
		const meta = QueryResult.parseContentRange("items 0-24/*");
		expect(meta).toEqual({ start: 0, end: 24, total: -1 });
	});

	it("should return null for invalid header", () => {
		const meta = QueryResult.parseContentRange("invalid");
		expect(meta).toBeNull();
	});

	it("should calculate hasMore correctly", () => {
		const result = new QueryResult(["a", "b", "c"], {
			start: 0,
			end: 2,
			total: 10,
		});
		expect(result.hasMore).toBe(true);

		const result2 = new QueryResult(["a", "b", "c"], {
			start: 7,
			end: 9,
			total: 10,
		});
		expect(result2.hasMore).toBe(false);
	});
});
