/**
 * Type Generator Script for BV-BRC TypeScript Client
 *
 * This script crawls the bvbrc-solr directory, parses managed-schema XML files,
 * and generates TypeScript interfaces for all data types.
 *
 * Usage: npm run generate-types
 */

import { readdir, readFile, stat, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Path to the Solr schemas directory (relative to this script)
const SOLR_DIR = join(__dirname, "../../bvbrc-solr");
const OUTPUT_FILE = join(__dirname, "../src/types/generated.ts");

/**
 * Mapping of Solr field types to TypeScript types
 */
const SOLR_TYPE_MAP: Record<string, string> = {
	// String types
	string: "string",
	strings: "string",
	string_ci: "string",
	string_raw: "string",
	text_custom: "string",
	text_general: "string",

	// Numeric types
	int: "number",
	pint: "number",
	pints: "number",
	float: "number",
	pfloat: "number",
	pfloats: "number",
	long: "number",
	plong: "number",
	plongs: "number",
	double: "number",
	pdouble: "number",
	pdoubles: "number",

	// Boolean types
	boolean: "boolean",
	booleans: "boolean",

	// Date types (stored as ISO strings)
	pdate: "string",
	pdates: "string",

	// Special types
	random: "number",
};

/**
 * Interface representing a parsed Solr field
 */
interface SolrField {
	name: string;
	type: string;
	multiValued: boolean;
	indexed: boolean;
	stored: boolean;
	deprecated: boolean;
}

/**
 * Parse a managed-schema XML file and extract field definitions
 */
async function parseSchema(schemaPath: string): Promise<SolrField[]> {
	const content = await readFile(schemaPath, "utf-8");
	const fields: SolrField[] = [];

	// Extract all <field> elements using regex
	// We're using regex instead of a full XML parser to avoid additional dependencies
	const fieldRegex = /<field\s+([^>]+)\/?>(?:<!--\s*(deprecated)\s*-->)?/gi;

	// Also check for deprecated comments before the field
	const lines = content.split("\n");
	const deprecatedLines = new Set<number>();

	lines.forEach((line: string, idx: number) => {
		if (line.includes("deprecated") && line.includes("<!--")) {
			deprecatedLines.add(idx);
			deprecatedLines.add(idx + 1); // The field might be on the next line
		}
	});

	let match: RegExpExecArray | null = fieldRegex.exec(content);
	while (match) {
		const attrs = match[1] ?? "";

		// Extract attributes
		const nameMatch = attrs.match(/name="([^"]+)"/);
		const typeMatch = attrs.match(/type="([^"]+)"/);
		const multiValuedMatch = attrs.match(/multiValued="([^"]+)"/);
		const indexedMatch = attrs.match(/indexed="([^"]+)"/);
		const storedMatch = attrs.match(/stored="([^"]+)"/);

		if (nameMatch?.[1] && typeMatch?.[1]) {
			const name = nameMatch[1];
			const type = typeMatch[1];

			// Skip internal Solr fields
			if (name.startsWith("_") && name !== "_version_") {
				continue;
			}

			// Skip text field (used for full-text search, not actual data)
			if (name === "text") {
				continue;
			}

			// Check if deprecated (by comment in the same line or the match suffix)
			const lineNum = content.substring(0, match.index).split("\n").length - 1;
			const isDeprecated: boolean =
				match[2] === "deprecated" ||
				attrs.includes("deprecated") ||
				deprecatedLines.has(lineNum) ||
				Boolean(match[0]?.includes("deprecated"));

			fields.push({
				name,
				type,
				multiValued: multiValuedMatch?.[1] === "true",
				indexed: indexedMatch?.[1] !== "false",
				stored: storedMatch?.[1] !== "false",
				deprecated: isDeprecated,
			});
		}
		match = fieldRegex.exec(content);
	}

	return fields;
}

/**
 * Convert collection name to PascalCase interface name
 */
function toPascalCase(str: string): string {
	return str
		.split(/[_-]/)
		.map((part) => part.charAt(0).toUpperCase() + part.slice(1).toLowerCase())
		.join("");
}

/**
 * Convert Solr field type to TypeScript type
 */
function solrTypeToTs(solrType: string, multiValued: boolean): string {
	const tsType = SOLR_TYPE_MAP[solrType] ?? "unknown";
	return multiValued ? `${tsType}[]` : tsType;
}

/**
 * Check if a field name needs to be quoted (starts with number or has special chars)
 */
function needsQuotes(name: string): boolean {
	// Field names starting with a number need quotes
	if (/^\d/.test(name)) return true;
	// Field names with special characters need quotes
	if (!/^[a-zA-Z_][a-zA-Z0-9_]*$/.test(name)) return true;
	return false;
}

/**
 * Generate TypeScript interface for a collection
 */
function generateInterface(
	collectionName: string,
	fields: SolrField[],
): string {
	const interfaceName = toPascalCase(collectionName);

	const lines: string[] = [
		`/**`,
		` * ${interfaceName} - Auto-generated from Solr schema`,
		` * Collection: ${collectionName}`,
		` */`,
		`export interface ${interfaceName} {`,
	];

	for (const field of fields) {
		const tsType = solrTypeToTs(field.type, field.multiValued);
		const optional = "?"; // All fields are optional since Solr doesn't require them

		if (field.deprecated) {
			lines.push(`  /** @deprecated */`);
		}

		// Quote field names that start with numbers or have special characters
		const fieldName = needsQuotes(field.name) ? `'${field.name}'` : field.name;
		lines.push(`  ${fieldName}${optional}: ${tsType};`);
	}

	lines.push("}");

	return lines.join("\n");
}

/**
 * Main function to scan schemas and generate types
 */
async function main(): Promise<void> {
	console.log("🔍 Scanning Solr schemas...");

	const collections: Map<string, SolrField[]> = new Map();

	// Read the Solr directory
	const entries = await readdir(SOLR_DIR);

	for (const entry of entries) {
		const entryPath = join(SOLR_DIR, entry);
		const entryStat = await stat(entryPath);

		if (!entryStat.isDirectory()) {
			continue;
		}

		// Skip non-collection directories
		if (entry.startsWith(".") || entry === "sharedConfig") {
			continue;
		}

		// Check for managed-schema file
		const schemaPath = join(entryPath, "managed-schema");
		try {
			await stat(schemaPath);
		} catch {
			console.log(`  ⏭️  Skipping ${entry} (no managed-schema)`);
			continue;
		}

		console.log(`  📄 Parsing ${entry}/managed-schema...`);
		const fields = await parseSchema(schemaPath);
		collections.set(entry, fields);
	}

	console.log(`\n✅ Found ${collections.size} collections`);

	// Generate the output file
	const outputLines: string[] = [
		"/**",
		" * Auto-generated TypeScript types for BV-BRC Data API",
		" * Generated from Solr managed-schema files",
		" * ",
		` * Generated at: ${new Date().toISOString()}`,
		" * DO NOT EDIT MANUALLY - Run `npm run generate-types` to regenerate",
		" */",
		"",
		"/* eslint-disable @typescript-eslint/no-empty-interface */",
		"",
	];

	// Generate interfaces for each collection
	const sortedCollections = [...collections.entries()].sort((a, b) =>
		a[0].localeCompare(b[0]),
	);

	for (const [collectionName, fields] of sortedCollections) {
		outputLines.push(generateInterface(collectionName, fields));
		outputLines.push("");
	}

	// Generate the DataTypeRegistry interface
	outputLines.push("/**");
	outputLines.push(
		" * Registry mapping collection names to their TypeScript types",
	);
	outputLines.push(" */");
	outputLines.push("export interface DataTypeRegistry {");

	for (const [collectionName] of sortedCollections) {
		const interfaceName = toPascalCase(collectionName);
		outputLines.push(`  ${collectionName}: ${interfaceName};`);
	}

	outputLines.push("}");
	outputLines.push("");

	// Generate the DataTypeName type
	outputLines.push("/**");
	outputLines.push(" * Union type of all valid data type names");
	outputLines.push(" */");
	outputLines.push("export type DataTypeName = keyof DataTypeRegistry;");
	outputLines.push("");

	// Generate the DATA_TYPES array
	outputLines.push("/**");
	outputLines.push(" * Array of all valid data type names");
	outputLines.push(" */");
	outputLines.push("export const DATA_TYPES: DataTypeName[] = [");
	for (const [collectionName] of sortedCollections) {
		outputLines.push(`  '${collectionName}',`);
	}
	outputLines.push("] as const;");
	outputLines.push("");

	// Write the output file
	const outputContent = outputLines.join("\n");
	await writeFile(OUTPUT_FILE, outputContent, "utf-8");

	console.log(`\n📝 Generated types written to: ${OUTPUT_FILE}`);
	console.log(`   ${collections.size} interfaces generated`);
}

main().catch((error) => {
	console.error("❌ Error generating types:", error);
	process.exit(1);
});
