# Examples

This document provides practical code examples for common use cases with the BV-BRC TypeScript Client.

## Table of Contents

- [Basic Queries](#basic-queries)
- [Genome Analysis](#genome-analysis)
- [Feature Queries](#feature-queries)
- [Taxonomy Navigation](#taxonomy-navigation)
- [Antimicrobial Resistance](#antimicrobial-resistance)
- [Pathway and Subsystem Analysis](#pathway-and-subsystem-analysis)
- [Protein Data](#protein-data)
- [Epitope Queries](#epitope-queries)
- [Pagination](#pagination)
- [Bulk Data Export](#bulk-data-export)
- [Next.js Integration](#nextjs-integration)

---

## Basic Queries

### Fetching a Single Record

```typescript
import { BVBRCClient } from 'bvbrc-ts-client';

const client = new BVBRCClient();

// Get a genome by ID
const genome = await client.getGenome('83332.12');
console.log(`Name: ${genome.genome_name}`);
console.log(`Length: ${genome.genome_length} bp`);
console.log(`GC Content: ${genome.gc_content}%`);
```

### Simple Query with RQL String

```typescript
import { BVBRCClient } from 'bvbrc-ts-client';

const client = new BVBRCClient();

// Find all complete genomes from human hosts
const result = await client.queryGenomes('eq(host_name,Human)&eq(genome_status,Complete)', {
  limit: 100
});

console.log(`Found ${result.total} complete human pathogen genomes`);
for (const genome of result.items) {
  console.log(`- ${genome.genome_name}`);
}
```

### Query with RQL Builder

```typescript
import { BVBRCClient, rql } from 'bvbrc-ts-client';

const client = new BVBRCClient();

const query = rql('genome')
  .eq('host_name', 'Human')
  .eq('genome_status', 'Complete')
  .gt('genome_length', 2000000)
  .select(['genome_id', 'genome_name', 'genome_length', 'taxon_id'])
  .sort(['-genome_length'])
  .limit(100);

const result = await client.queryGenomes(query);
```

### Keyword Search

```typescript
import { BVBRCClient, rql } from 'bvbrc-ts-client';

const client = new BVBRCClient();

// Search for genomes mentioning "tuberculosis"
const query = rql('genome')
  .keyword('tuberculosis')
  .select(['genome_id', 'genome_name', 'host_name'])
  .limit(50);

const result = await client.queryGenomes(query);
```

---

## Genome Analysis

### Find Genomes by Taxonomic ID

```typescript
import { BVBRCClient, rql } from 'bvbrc-ts-client';

const client = new BVBRCClient();

// Find all Mycobacterium tuberculosis genomes (taxon_id: 1773)
const query = rql('genome')
  .eq('taxon_id', 1773)
  .eq('genome_status', 'Complete')
  .select([
    'genome_id',
    'genome_name',
    'genome_length',
    'contigs',
    'isolation_country',
    'collection_date'
  ])
  .limit(500);

const result = await client.queryGenomes(query);

console.log(`Found ${result.total} M. tuberculosis genomes`);
```

### Get Genome Quality Metrics

```typescript
import { BVBRCClient } from 'bvbrc-ts-client';

const client = new BVBRCClient();

const genome = await client.getGenome('83332.12');

console.log('Quality Metrics:');
console.log(`  Coarse Consistency: ${genome.coarse_consistency}%`);
console.log(`  Fine Consistency: ${genome.fine_consistency}%`);
console.log(`  CheckM Completeness: ${genome.checkm_completeness}%`);
console.log(`  CheckM Contamination: ${genome.checkm_contamination}%`);
console.log(`  Genome Quality: ${genome.genome_quality}`);
```

### Find Genomes from a Specific Country and Year

```typescript
import { BVBRCClient, rql } from 'bvbrc-ts-client';

const client = new BVBRCClient();

const query = rql('genome')
  .eq('isolation_country', 'United States')
  .eq('collection_year', 2023)
  .gt('genome_length', 1000000)
  .select([
    'genome_id',
    'genome_name',
    'collection_date',
    'host_name',
    'disease'
  ])
  .limit(100);

const result = await client.queryGenomes(query);
```

---

## Feature Queries

### Get All Features for a Genome

```typescript
import { BVBRCClient } from 'bvbrc-ts-client';

const client = new BVBRCClient();

// Get all features for a genome
const result = await client.getGenomeFeatures('83332.12', {
  limit: 5000
});

console.log(`Genome has ${result.total} features`);

// Count feature types
const featureTypes = new Map<string, number>();
for (const feature of result.items) {
  const type = feature.feature_type ?? 'unknown';
  featureTypes.set(type, (featureTypes.get(type) ?? 0) + 1);
}

console.log('Feature type distribution:');
for (const [type, count] of featureTypes) {
  console.log(`  ${type}: ${count}`);
}
```

### Find Genes by Product Name

```typescript
import { BVBRCClient, rql } from 'bvbrc-ts-client';

const client = new BVBRCClient();

// Find all RNA polymerase genes in a genome
const query = rql('genome_feature')
  .eq('genome_id', '83332.12')
  .like('product', '*RNA polymerase*')
  .select(['feature_id', 'gene', 'product', 'start', 'end', 'strand'])
  .limit(100);

const result = await client.queryGenomeFeatures(query);

for (const feature of result.items) {
  console.log(`${feature.gene}: ${feature.product} (${feature.start}-${feature.end})`);
}
```

### Find Features with Specific GO Terms

```typescript
import { BVBRCClient, rql } from 'bvbrc-ts-client';

const client = new BVBRCClient();

// Find features annotated with a specific GO term
const query = rql('genome_feature')
  .eq('genome_id', '83332.12')
  .in('go', ['GO:0003677']) // DNA binding
  .select(['feature_id', 'gene', 'product', 'go'])
  .limit(100);

const result = await client.queryGenomeFeatures(query);
```

### Get Features from Multiple Genomes

```typescript
import { BVBRCClient } from 'bvbrc-ts-client';

const client = new BVBRCClient();

const genomeIds = ['83332.12', '83332.111', '83332.283'];

const result = await client.getGenomeFeatures(genomeIds, {
  select: ['genome_id', 'feature_id', 'gene', 'product'],
  limit: 10000
});

console.log(`Found ${result.total} features across ${genomeIds.length} genomes`);
```

---

## Taxonomy Navigation

### Get Taxonomy Information

```typescript
import { BVBRCClient } from 'bvbrc-ts-client';

const client = new BVBRCClient();

// Get taxonomy entry for Mycobacterium
const taxon = await client.getTaxonomy('1763');

console.log(`Taxon: ${taxon.taxon_name}`);
console.log(`Rank: ${taxon.taxon_rank}`);
console.log(`Parent ID: ${taxon.parent_id}`);
console.log(`Lineage: ${taxon.lineage}`);
console.log(`Genomes: ${taxon.genome_count}`);
```

### Find All Species in a Genus

```typescript
import { BVBRCClient, rql } from 'bvbrc-ts-client';

const client = new BVBRCClient();

// Find all species in Mycobacterium genus
const query = rql('taxonomy')
  .eq('taxon_rank', 'species')
  .in('lineage_ids', [1763]) // Mycobacterium taxon ID
  .select(['taxon_id', 'taxon_name', 'genome_count'])
  .sort(['-genome_count'])
  .limit(100);

const result = await client.queryTaxonomys(query);

for (const taxon of result.items) {
  console.log(`${taxon.taxon_name}: ${taxon.genome_count} genomes`);
}
```

---

## Antimicrobial Resistance

### Get AMR Data for a Genome

```typescript
import { BVBRCClient, rql } from 'bvbrc-ts-client';

const client = new BVBRCClient();

const query = rql('genome_amr')
  .eq('genome_id', '83332.12')
  .select([
    'antibiotic',
    'resistant_phenotype',
    'measurement',
    'measurement_value',
    'measurement_unit',
    'laboratory_typing_method'
  ])
  .limit(100);

const result = await client.queryGenomeAMRs(query);

console.log('AMR Profile:');
for (const amr of result.items) {
  console.log(`  ${amr.antibiotic}: ${amr.resistant_phenotype}`);
}
```

### Find Resistant Genomes

```typescript
import { BVBRCClient, rql } from 'bvbrc-ts-client';

const client = new BVBRCClient();

// Find genomes resistant to isoniazid
const query = rql('genome_amr')
  .eq('antibiotic', 'isoniazid')
  .eq('resistant_phenotype', 'Resistant')
  .select(['genome_id', 'genome_name', 'antibiotic', 'evidence'])
  .limit(100);

const result = await client.queryGenomeAMRs(query);

console.log(`Found ${result.total} isoniazid-resistant genomes`);
```

### Search Antibiotic Reference Data

```typescript
import { BVBRCClient, rql } from 'bvbrc-ts-client';

const client = new BVBRCClient();

// Search for antibiotics by name
const query = rql('antibiotics')
  .like('antibiotic_name', '*penicillin*')
  .select([
    'antibiotic_name',
    'molecular_formula',
    'mechanism_of_action',
    'pharmacological_classes'
  ])
  .limit(20);

const result = await client.queryAntibiotics(query);

for (const antibiotic of result.items) {
  console.log(`${antibiotic.antibiotic_name}`);
  console.log(`  Formula: ${antibiotic.molecular_formula}`);
  console.log(`  Mechanism: ${antibiotic.mechanism_of_action?.join(', ')}`);
}
```

---

## Pathway and Subsystem Analysis

### Get Pathways for a Genome

```typescript
import { BVBRCClient, rql } from 'bvbrc-ts-client';

const client = new BVBRCClient();

const query = rql('pathway')
  .eq('genome_id', '83332.12')
  .select(['pathway_id', 'pathway_name', 'pathway_class', 'ec_number', 'gene'])
  .limit(1000);

const result = await client.queryPathways(query);

// Group by pathway
const pathways = new Map<string, string[]>();
for (const entry of result.items) {
  const name = entry.pathway_name ?? 'Unknown';
  if (!pathways.has(name)) {
    pathways.set(name, []);
  }
  if (entry.gene) {
    pathways.get(name)!.push(entry.gene);
  }
}

console.log('Pathways:');
for (const [name, genes] of pathways) {
  console.log(`  ${name}: ${genes.length} genes`);
}
```

### Get Subsystem Coverage

```typescript
import { BVBRCClient, rql } from 'bvbrc-ts-client';

const client = new BVBRCClient();

const query = rql('subsystem')
  .eq('genome_id', '83332.12')
  .eq('active', 'active')
  .select(['superclass', 'class', 'subclass', 'subsystem_name', 'role_name'])
  .limit(5000);

const result = await client.querySubsystems(query);

// Count by superclass
const superclasses = new Map<string, number>();
for (const entry of result.items) {
  const sc = entry.superclass ?? 'Unknown';
  superclasses.set(sc, (superclasses.get(sc) ?? 0) + 1);
}

console.log('Subsystem distribution by superclass:');
for (const [sc, count] of superclasses) {
  console.log(`  ${sc}: ${count}`);
}
```

---

## Protein Data

### Find Protein Structures

```typescript
import { BVBRCClient, rql } from 'bvbrc-ts-client';

const client = new BVBRCClient();

// Find PDB structures for a specific organism
const query = rql('protein_structure')
  .eq('taxon_id', 1773)
  .select(['pdb_id', 'title', 'method', 'resolution', 'release_date'])
  .sort(['-release_date'])
  .limit(50);

const result = await client.queryProteinStructures(query);

for (const structure of result.items) {
  console.log(`${structure.pdb_id}: ${structure.title}`);
  console.log(`  Method: ${structure.method?.join(', ')}`);
  console.log(`  Resolution: ${structure.resolution}`);
}
```

### Find Protein-Protein Interactions

```typescript
import { BVBRCClient, rql } from 'bvbrc-ts-client';

const client = new BVBRCClient();

// Find PPIs for a specific genome
const query = rql('ppi')
  .eq('genome_id_a', '83332.12')
  .select([
    'gene_a',
    'gene_b',
    'interaction_type',
    'detection_method',
    'pmid'
  ])
  .limit(100);

const result = await client.queryPPIs(query);

for (const ppi of result.items) {
  console.log(`${ppi.gene_a} <-> ${ppi.gene_b}`);
  console.log(`  Type: ${ppi.interaction_type?.join(', ')}`);
}
```

---

## Epitope Queries

### Find Epitopes for a Pathogen

```typescript
import { BVBRCClient, rql } from 'bvbrc-ts-client';

const client = new BVBRCClient();

const query = rql('epitope')
  .eq('taxon_id', 1773)
  .select([
    'epitope_id',
    'epitope_type',
    'epitope_sequence',
    'protein_name',
    'host_name',
    'total_assays'
  ])
  .sort(['-total_assays'])
  .limit(100);

const result = await client.queryEpitopes(query);

for (const epitope of result.items) {
  console.log(`${epitope.epitope_id} (${epitope.epitope_type})`);
  console.log(`  Protein: ${epitope.protein_name}`);
  console.log(`  Sequence: ${epitope.epitope_sequence}`);
  console.log(`  Assays: ${epitope.total_assays}`);
}
```

### Get Assay Details for an Epitope

```typescript
import { BVBRCClient, rql } from 'bvbrc-ts-client';

const client = new BVBRCClient();

const query = rql('epitope_assay')
  .eq('epitope_id', 'IEDB_12345')
  .select([
    'assay_type',
    'assay_method',
    'assay_result',
    'mhc_allele',
    'host_name',
    'pmid'
  ])
  .limit(50);

const result = await client.queryEpitopeAssays(query);
```

---

## Pagination

### Iterate Through All Results

```typescript
import { BVBRCClient, rql } from 'bvbrc-ts-client';

const client = new BVBRCClient();

async function* getAllGenomes(taxonId: number) {
  const pageSize = 1000;
  let offset = 0;

  while (true) {
    const query = rql('genome')
      .eq('taxon_id', taxonId)
      .select(['genome_id', 'genome_name'])
      .limit(pageSize, offset);

    const result = await client.queryGenomes(query);

    for (const genome of result.items) {
      yield genome;
    }

    if (!result.hasMore) {
      break;
    }

    offset = result.end + 1;
  }
}

// Usage
for await (const genome of getAllGenomes(1763)) {
  console.log(genome.genome_name);
}
```

### Manual Pagination

```typescript
import { BVBRCClient, rql } from 'bvbrc-ts-client';

const client = new BVBRCClient();

const pageSize = 100;
let currentPage = 0;

// Fetch first page
let result = await client.queryGenomes(rql('genome').eq('host_name', 'Human').limit(pageSize));

console.log(`Page ${currentPage + 1}: ${result.items.length} items (${result.total} total)`);

// Fetch next pages
while (result.hasMore) {
  currentPage++;
  result = await client.queryGenomes(
    rql('genome').eq('host_name', 'Human').limit(pageSize, currentPage * pageSize)
  );
  console.log(`Page ${currentPage + 1}: ${result.items.length} items`);
}
```

---

## Bulk Data Export

### Download Large Dataset

```typescript
import { BVBRCClient, rql } from 'bvbrc-ts-client';

const client = new BVBRCClient();

// Enable download mode for queries exceeding 25,000 rows
const query = rql('genome_feature')
  .eq('genome_id', '83332.12')
  .select(['feature_id', 'gene', 'product', 'start', 'end'])
  .limit(100000);

const result = await client.queryGenomeFeatures(query, {
  download: true
});

console.log(`Downloaded ${result.items.length} features`);
```

### Export to CSV Format

```typescript
import { BVBRCClient, rql } from 'bvbrc-ts-client';

const client = new BVBRCClient();

// Request CSV format directly from the API
const result = await client.query('genome', rql('genome').eq('host_name', 'Human').limit(100), {
  accept: 'text/csv'
});

// The result contains CSV text
const csvData = result.items[0] as unknown as string;
console.log(csvData);
```

---

## Next.js Integration

### Server Component

```typescript
// app/genomes/page.tsx
import { BVBRCClient, rql } from 'bvbrc-ts-client';

export default async function GenomesPage() {
  const client = new BVBRCClient();

  const query = rql('genome')
    .eq('host_name', 'Human')
    .eq('genome_status', 'Complete')
    .select(['genome_id', 'genome_name', 'genome_length'])
    .sort(['-genome_length'])
    .limit(20);

  const result = await client.queryGenomes(query);

  return (
    <div>
      <h1>Top Human Pathogen Genomes</h1>
      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Length</th>
          </tr>
        </thead>
        <tbody>
          {result.items.map((genome) => (
            <tr key={genome.genome_id}>
              <td>{genome.genome_id}</td>
              <td>{genome.genome_name}</td>
              <td>{genome.genome_length?.toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p>Showing {result.length} of {result.total} results</p>
    </div>
  );
}
```

### API Route Handler

```typescript
// app/api/genomes/route.ts
import { NextResponse } from 'next/server';
import { BVBRCClient, rql } from 'bvbrc-ts-client';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const hostName = searchParams.get('host') ?? 'Human';
  const limit = parseInt(searchParams.get('limit') ?? '100');

  const client = new BVBRCClient();

  const query = rql('genome')
    .eq('host_name', hostName)
    .select(['genome_id', 'genome_name', 'genome_length', 'host_name'])
    .limit(limit);

  try {
    const result = await client.queryGenomes(query);

    return NextResponse.json({
      genomes: result.items,
      total: result.total,
      hasMore: result.hasMore
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch genomes' },
      { status: 500 }
    );
  }
}
```

### Client Component with React Query

```typescript
// components/GenomeSearch.tsx
'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { BVBRCClient, rql, type Genome } from 'bvbrc-ts-client';

const client = new BVBRCClient();

export function GenomeSearch() {
  const [searchTerm, setSearchTerm] = useState('');

  const { data, isLoading, error } = useQuery({
    queryKey: ['genomes', searchTerm],
    queryFn: async () => {
      if (!searchTerm) return { items: [], total: 0 };

      const query = rql('genome')
        .keyword(searchTerm)
        .select(['genome_id', 'genome_name', 'host_name'])
        .limit(20);

      return client.queryGenomes(query);
    },
    enabled: searchTerm.length > 2
  });

  return (
    <div>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search genomes..."
      />

      {isLoading && <p>Loading...</p>}

      {error && <p>Error: {error.message}</p>}

      {data && (
        <ul>
          {data.items.map((genome) => (
            <li key={genome.genome_id}>
              {genome.genome_name} ({genome.host_name})
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
```
