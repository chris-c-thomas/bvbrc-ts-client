# API Reference

Complete reference documentation for all methods and types in the BV-BRC TypeScript Client.

## Table of Contents

- [BVBRCClient](#bvbrcclient)
  - [Constructor](#constructor)
  - [Core Methods](#core-methods)
  - [Convenience Methods](#convenience-methods)
  - [Permission Methods](#permission-methods)
- [QueryResult](#queryresult)
- [QueryOptions](#queryoptions)
- [Types and Interfaces](#types-and-interfaces)

---

## BVBRCClient

The main client class for interacting with the BV-BRC Data API.

### Constructor

```typescript
new BVBRCClient(config?: BVBRCClientConfig)
```

#### Parameters

| Parameter | Type | Description |
|-----------|------|-------------|
| `config` | `BVBRCClientConfig` | Optional configuration object |

#### BVBRCClientConfig

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `baseUrl` | `string` | `https://www.bv-brc.org/api` | Base URL of the BV-BRC API |
| `token` | `string` | `undefined` | Authorization token for authenticated requests |

#### Example

```typescript
// Default configuration
const client = new BVBRCClient();

// Custom configuration
const client = new BVBRCClient({
  baseUrl: 'https://custom.bv-brc.org/api',
  token: 'your-auth-token'
});
```

---

### Core Methods

#### init()

Initialize or reinitialize the client with a new endpoint.

```typescript
init(endpoint: string, token?: string): void
```

| Parameter | Type | Description |
|-----------|------|-------------|
| `endpoint` | `string` | The API endpoint URL |
| `token` | `string` | Optional authorization token |

#### setToken()

Set or update the authorization token.

```typescript
setToken(token: string): void
```

---

#### get()

Retrieve a single record by its unique identifier.

```typescript
get<K extends DataTypeName>(dataType: K, id: string): Promise<DataTypeRegistry[K]>
```

| Parameter | Type | Description |
|-----------|------|-------------|
| `dataType` | `DataTypeName` | The collection to query (e.g., 'genome', 'taxonomy') |
| `id` | `string` | The unique identifier of the record |

**Returns:** A promise that resolves to the record.

**Throws:**

- `NotFound` - If the record does not exist
- `InvalidDataType` - If the data type is not valid

#### Example

```typescript
const genome = await client.get('genome', '83332.12');
console.log(genome.genome_name);
```

---

#### query()

Query a collection using RQL or Solr query syntax.

```typescript
query<K extends DataTypeName>(
  dataType: K,
  query: string | RqlBuilder<K>,
  options?: QueryOptions
): Promise<QueryResult<DataTypeRegistry[K]>>
```

| Parameter | Type | Description |
|-----------|------|-------------|
| `dataType` | `DataTypeName` | The collection to query |
| `query` | `string \| RqlBuilder<K>` | The query string or RQL builder instance |
| `options` | `QueryOptions` | Optional query parameters |

**Returns:** A promise that resolves to a `QueryResult` containing matching records and pagination metadata.

#### Example

```typescript
// Using a query string
const result = await client.query('genome', 'eq(host_name,Human)', {
  limit: 100,
  select: ['genome_id', 'genome_name']
});

// Using the RQL builder
const query = rql('genome').eq('host_name', 'Human').limit(100);
const result = await client.query('genome', query);
```

---

#### getSchema()

Retrieve the Solr schema definition for a data type.

```typescript
getSchema<K extends DataTypeName>(dataType: K): Promise<unknown>
```

| Parameter | Type | Description |
|-----------|------|-------------|
| `dataType` | `DataTypeName` | The collection to get the schema for |

**Returns:** A promise that resolves to the Solr schema definition.

#### Example

```typescript
const schema = await client.getSchema('genome');
console.log(schema);
```

---

### Convenience Methods

The client provides convenience methods for commonly used data types. Each data type has a `get*` method for retrieving single records and a `query*` method for searching.

#### Genome Methods

```typescript
// Get a single genome
getGenome(id: string): Promise<Genome>

// Query genomes
queryGenomes(query: string | RqlBuilder<'genome'>, options?: QueryOptions): Promise<QueryResult<Genome>>
```

#### Genome Feature Methods

```typescript
// Get a single genome feature
getGenomeFeature(id: string): Promise<GenomeFeature>

// Query genome features
queryGenomeFeatures(query: string | RqlBuilder<'genome_feature'>, options?: QueryOptions): Promise<QueryResult<GenomeFeature>>

// Get features for specific genome(s)
getGenomeFeatures(genomeIds: string | string[], options?: QueryOptions): Promise<QueryResult<GenomeFeature>>

// Get features for genomes matching a query
getGenomeFeaturesByQuery(
  genomeQuery: string,
  featureFilter?: string,
  options?: QueryOptions & { genomeLimit?: number }
): Promise<QueryResult<GenomeFeature>>
```

#### Genome Sequence Methods

```typescript
// Get a single genome sequence
getGenomeSequence(id: string): Promise<GenomeSequence>

// Query genome sequences
queryGenomeSequences(query: string | RqlBuilder<'genome_sequence'>, options?: QueryOptions): Promise<QueryResult<GenomeSequence>>

// Get sequences for specific genome(s)
getGenomeSequences(genomeIds: string | string[], options?: QueryOptions): Promise<QueryResult<GenomeSequence>>
```

#### Feature Sequence Methods

```typescript
getFeatureSequence(id: string): Promise<FeatureSequence>
queryFeatureSequences(query: string | RqlBuilder<'feature_sequence'>, options?: QueryOptions): Promise<QueryResult<FeatureSequence>>
```

#### Taxonomy Methods

```typescript
getTaxonomy(id: string): Promise<Taxonomy>
queryTaxonomys(query: string | RqlBuilder<'taxonomy'>, options?: QueryOptions): Promise<QueryResult<Taxonomy>>
```

#### Antibiotic Methods

```typescript
getAntibiotic(id: string): Promise<Antibiotics>
queryAntibiotics(query: string | RqlBuilder<'antibiotics'>, options?: QueryOptions): Promise<QueryResult<Antibiotics>>
```

#### Genome AMR Methods

```typescript
getGenomeAMR(id: string): Promise<GenomeAmr>
queryGenomeAMRs(query: string | RqlBuilder<'genome_amr'>, options?: QueryOptions): Promise<QueryResult<GenomeAmr>>
```

#### Gene Ontology Reference Methods

```typescript
getGeneOntologyRef(id: string): Promise<GeneOntologyRef>
queryGeneOntologyRefs(query: string | RqlBuilder<'gene_ontology_ref'>, options?: QueryOptions): Promise<QueryResult<GeneOntologyRef>>
```

#### Specialty Gene Methods

```typescript
getSpecialtyGene(id: string): Promise<SpGene>
querySpecialtyGenes(query: string | RqlBuilder<'sp_gene'>, options?: QueryOptions): Promise<QueryResult<SpGene>>
```

#### Specialty Gene Evidence Methods

```typescript
getSpecialtyGeneEvidence(id: string): Promise<SpGeneEvidence>
querySpecialtyGeneEvidences(query: string | RqlBuilder<'sp_gene_evidence'>, options?: QueryOptions): Promise<QueryResult<SpGeneEvidence>>
```

#### Specialty Gene Reference Methods

```typescript
getSpecialtyGeneRef(id: string): Promise<SpGeneRef>
querySpecialtyGeneRefs(query: string | RqlBuilder<'sp_gene_ref'>, options?: QueryOptions): Promise<QueryResult<SpGeneRef>>
```

#### Pathway Methods

```typescript
getPathway(id: string): Promise<Pathway>
queryPathways(query: string | RqlBuilder<'pathway'>, options?: QueryOptions): Promise<QueryResult<Pathway>>
```

#### Pathway Reference Methods

```typescript
getPathwayRef(id: string): Promise<PathwayRef>
queryPathwayRefs(query: string | RqlBuilder<'pathway_ref'>, options?: QueryOptions): Promise<QueryResult<PathwayRef>>
```

#### Subsystem Methods

```typescript
getSubsystem(id: string): Promise<Subsystem>
querySubsystems(query: string | RqlBuilder<'subsystem'>, options?: QueryOptions): Promise<QueryResult<Subsystem>>
```

#### Subsystem Reference Methods

```typescript
getSubsystemRef(id: string): Promise<SubsystemRef>
querySubsystemRefs(query: string | RqlBuilder<'subsystem_ref'>, options?: QueryOptions): Promise<QueryResult<SubsystemRef>>
```

#### Protein-Protein Interaction Methods

```typescript
getPPI(id: string): Promise<Ppi>
queryPPIs(query: string | RqlBuilder<'ppi'>, options?: QueryOptions): Promise<QueryResult<Ppi>>
```

#### Protein Family Reference Methods

```typescript
getProteinFamilyRef(id: string): Promise<ProteinFamilyRef>
queryProteinFamilyRefs(query: string | RqlBuilder<'protein_family_ref'>, options?: QueryOptions): Promise<QueryResult<ProteinFamilyRef>>
```

#### Protein Structure Methods

```typescript
getProteinStructure(id: string): Promise<ProteinStructure>
queryProteinStructures(query: string | RqlBuilder<'protein_structure'>, options?: QueryOptions): Promise<QueryResult<ProteinStructure>>
```

#### Epitope Methods

```typescript
getEpitope(id: string): Promise<Epitope>
queryEpitopes(query: string | RqlBuilder<'epitope'>, options?: QueryOptions): Promise<QueryResult<Epitope>>
```

#### Epitope Assay Methods

```typescript
getEpitopeAssay(id: string): Promise<EpitopeAssay>
queryEpitopeAssays(query: string | RqlBuilder<'epitope_assay'>, options?: QueryOptions): Promise<QueryResult<EpitopeAssay>>
```

#### Surveillance Methods

```typescript
getSurveillance(id: string): Promise<Surveillance>
querySurveillance(query: string | RqlBuilder<'surveillance'>, options?: QueryOptions): Promise<QueryResult<Surveillance>>
```

#### Serology Methods

```typescript
getSerology(id: string): Promise<Serology>
querySerology(query: string | RqlBuilder<'serology'>, options?: QueryOptions): Promise<QueryResult<Serology>>
```

#### Strain Methods

```typescript
getStrain(id: string): Promise<Strain>
queryStrains(query: string | RqlBuilder<'strain'>, options?: QueryOptions): Promise<QueryResult<Strain>>
```

#### ID Reference Methods

```typescript
getIDRef(id: string): Promise<IdRef>
queryIDRefs(query: string | RqlBuilder<'id_ref'>, options?: QueryOptions): Promise<QueryResult<IdRef>>
```

#### NIAID SGC Methods

```typescript
getMiscNIAIDSGC(id: string): Promise<MiscNiaidSgc>
queryMiscNIAIDSGCs(query: string | RqlBuilder<'misc_niaid_sgc'>, options?: QueryOptions): Promise<QueryResult<MiscNiaidSgc>>
```

#### Transcriptomics Experiment Methods

```typescript
getTranscriptomicsExperiment(id: string): Promise<TranscriptomicsExperiment>
queryTranscriptomicsExperiments(query: string | RqlBuilder<'transcriptomics_experiment'>, options?: QueryOptions): Promise<QueryResult<TranscriptomicsExperiment>>
```

#### Transcriptomics Gene Methods

```typescript
getTranscriptomicsGene(id: string): Promise<TranscriptomicsGene>
queryTranscriptomicsGenes(query: string | RqlBuilder<'transcriptomics_gene'>, options?: QueryOptions): Promise<QueryResult<TranscriptomicsGene>>
```

#### Transcriptomics Sample Methods

```typescript
getTranscriptomicsSample(id: string): Promise<TranscriptomicsSample>
queryTranscriptomicsSamples(query: string | RqlBuilder<'transcriptomics_sample'>, options?: QueryOptions): Promise<QueryResult<TranscriptomicsSample>>
```

---

### Permission Methods

#### setGenomePermissions()

Set access permissions for one or more genomes. Requires authentication.

```typescript
setGenomePermissions(
  ids: string | string[],
  permissions: PermissionInput[]
): Promise<unknown>
```

| Parameter | Type | Description |
|-----------|------|-------------|
| `ids` | `string \| string[]` | Genome ID(s) to set permissions on |
| `permissions` | `PermissionInput[]` | Array of permission objects |

**Throws:**

- `Unauthorized` - If no authorization token is set

#### Example

```typescript
import { BVBRCClient, Permission } from 'bvbrc-ts-client';

const client = new BVBRCClient({ token: 'your-auth-token' });

await client.setGenomePermissions('83332.12', [
  { user: 'user@example.com', permission: Permission.READ },
  { user: 'admin@example.com', permission: Permission.WRITE }
]);
```

#### solrPermsToObjects()

Convert Solr permission fields to human-readable permission objects.

```typescript
solrPermsToObjects(
  selection: Array<{ user_read?: string[]; user_write?: string[] }>
): PermissionOutput[]
```

---

## QueryResult

Wrapper class for query results with pagination metadata.

### Properties

| Property | Type | Description |
|----------|------|-------------|
| `items` | `T[]` | Array of items returned by the query |
| `start` | `number` | Starting index of this result set (0-based) |
| `end` | `number` | Ending index of this result set |
| `total` | `number` | Total number of items matching the query |
| `length` | `number` | Number of items in this result set |
| `hasMore` | `boolean` | Whether more results are available |

### Static Methods

#### parseContentRange()

Parse a Content-Range header to extract pagination metadata.

```typescript
static parseContentRange(header: string | null): PaginationMeta | null
```

---

## QueryOptions

Options for configuring query behavior.

| Property | Type | Default | Description |
|----------|------|---------|-------------|
| `queryLang` | `'rql' \| 'solr'` | `'rql'` | Query language to use |
| `limit` | `number` | API default | Maximum number of results to return |
| `start` | `number` | `0` | Starting offset for pagination |
| `select` | `string[]` | All fields | Fields to include in the response |
| `accept` | `AcceptFormat` | `'application/json'` | Response format |
| `download` | `boolean` | `false` | Enable download mode for large result sets |

### AcceptFormat

Available response formats:

| Format | Description |
|--------|-------------|
| `'application/json'` | Standard JSON response |
| `'application/solr+json'` | Raw Solr JSON response |
| `'text/csv'` | Comma-separated values |
| `'text/tsv'` | Tab-separated values |
| `'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'` | Excel spreadsheet |
| `'application/dna+fasta'` | DNA FASTA format |
| `'application/protein+fasta'` | Protein FASTA format |
| `'application/gff'` | GFF annotation format |

---

## Types and Interfaces

### QueryLanguage

```typescript
type QueryLanguage = 'rql' | 'solr';
```

### DataTypeName

Union type of all valid data type names:

```typescript
type DataTypeName = 
  | 'antibiotics'
  | 'bioset'
  | 'bioset_result'
  | 'enzyme_class_ref'
  | 'epitope'
  | 'epitope_assay'
  | 'experiment'
  | 'feature_sequence'
  | 'gene_ontology_ref'
  | 'genome'
  | 'genome_amr'
  | 'genome_feature'
  | 'genome_sequence'
  | 'genome_typing'
  | 'id_ref'
  | 'misc_niaid_sgc'
  | 'pathway'
  | 'pathway_ref'
  | 'ppi'
  | 'protein_family_ref'
  | 'protein_feature'
  | 'protein_structure'
  | 'sequence_feature'
  | 'sequence_feature_vt'
  | 'serology'
  | 'sp_gene'
  | 'sp_gene_evidence'
  | 'sp_gene_ref'
  | 'spike_lineage'
  | 'spike_variant'
  | 'strain'
  | 'structured_assertion'
  | 'subsystem'
  | 'subsystem_ref'
  | 'surveillance'
  | 'taxonomy'
  | 'transcriptomics_experiment'
  | 'transcriptomics_gene'
  | 'transcriptomics_sample';
```

### Permission

```typescript
enum Permission {
  READ = 'read',
  WRITE = 'write',
  UNCHANGED = 'unchanged'
}
```

### PermissionInput

```typescript
interface PermissionInput {
  user: string;
  permission: Permission | PermissionLabel;
}
```

### PermissionOutput

```typescript
interface PermissionOutput {
  user: string;
  perm: 'Can view' | 'Can edit';
}
```
