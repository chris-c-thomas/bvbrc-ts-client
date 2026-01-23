# Data Types Reference

This document provides a complete reference for all data collections available in the BV-BRC TypeScript Client.

## Table of Contents

- [Overview](#overview)
- [Core Genomic Data](#core-genomic-data)
  - [genome](#genome)
  - [genome_feature](#genome_feature)
  - [genome_sequence](#genome_sequence)
  - [genome_amr](#genome_amr)
  - [genome_typing](#genome_typing)
  - [feature_sequence](#feature_sequence)
- [Taxonomy](#taxonomy)
  - [taxonomy](#taxonomy-1)
- [Functional Annotations](#functional-annotations)
  - [pathway](#pathway)
  - [pathway_ref](#pathway_ref)
  - [subsystem](#subsystem)
  - [subsystem_ref](#subsystem_ref)
  - [enzyme_class_ref](#enzyme_class_ref)
  - [gene_ontology_ref](#gene_ontology_ref)
- [Protein Data](#protein-data)
  - [protein_family_ref](#protein_family_ref)
  - [protein_feature](#protein_feature)
  - [protein_structure](#protein_structure)
  - [ppi](#ppi)
- [Specialty Genes](#specialty-genes)
  - [sp_gene](#sp_gene)
  - [sp_gene_ref](#sp_gene_ref)
  - [sp_gene_evidence](#sp_gene_evidence)
- [Antibiotics and AMR](#antibiotics-and-amr)
  - [antibiotics](#antibiotics)
- [Epitopes and Immunology](#epitopes-and-immunology)
  - [epitope](#epitope)
  - [epitope_assay](#epitope_assay)
- [Surveillance and Serology](#surveillance-and-serology)
  - [surveillance](#surveillance)
  - [serology](#serology)
- [Transcriptomics](#transcriptomics)
  - [experiment](#experiment)
  - [transcriptomics_experiment](#transcriptomics_experiment)
  - [transcriptomics_sample](#transcriptomics_sample)
  - [transcriptomics_gene](#transcriptomics_gene)
- [Biosets](#biosets)
  - [bioset](#bioset)
  - [bioset_result](#bioset_result)
- [Viral Data](#viral-data)
  - [strain](#strain)
  - [spike_lineage](#spike_lineage)
  - [spike_variant](#spike_variant)
  - [sequence_feature](#sequence_feature)
  - [sequence_feature_vt](#sequence_feature_vt)
- [Reference Data](#reference-data)
  - [id_ref](#id_ref)
  - [misc_niaid_sgc](#misc_niaid_sgc)
  - [structured_assertion](#structured_assertion)

---

## Overview

All data types are auto-generated from Solr schema definitions and provide full TypeScript type safety. Each interface includes all available fields with their types and optional documentation.

### Importing Types

```typescript
import type {
  Genome,
  GenomeFeature,
  GenomeSequence,
  Taxonomy,
  // ... other types
} from 'bvbrc-ts-client';
```

### Common Fields

Many data types share common fields:

| Field | Type | Description |
|-------|------|-------------|
| `_version_` | `number` | Solr document version |
| `date_inserted` | `string` | ISO date when the record was created |
| `date_modified` | `string` | ISO date when the record was last modified |
| `public` | `boolean` | Whether the record is publicly accessible |
| `owner` | `string` | Owner of the record |
| `user_read` | `string[]` | Users with read access |
| `user_write` | `string[]` | Users with write access |

---

## Core Genomic Data

### genome

Core genome metadata including assembly information, host data, and quality metrics.

**Collection name:** `genome`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `genome_id` | `string` | Unique genome identifier |
| `genome_name` | `string` | Full genome name |
| `organism_name` | `string` | Organism name |
| `taxon_id` | `number` | NCBI Taxonomy ID |
| `taxon_lineage_ids` | `string[]` | Taxonomic lineage IDs |
| `taxon_lineage_names` | `string[]` | Taxonomic lineage names |
| `genome_status` | `string` | Genome status (Complete, WGS, etc.) |
| `genome_length` | `number` | Total genome length in base pairs |
| `gc_content` | `number` | GC content percentage |
| `contigs` | `number` | Number of contigs |
| `chromosomes` | `number` | Number of chromosomes |
| `plasmids` | `number` | Number of plasmids |
| `host_name` | `string` | Host organism name |
| `isolation_country` | `string` | Country of isolation |
| `collection_date` | `string` | Date of sample collection |
| `disease` | `string[]` | Associated diseases |

**Example:**

```typescript
const genome = await client.getGenome('83332.12');
console.log(genome.genome_name); // "Mycobacterium tuberculosis H37Rv"
console.log(genome.genome_length); // 4411532
```

---

### genome_feature

Gene and protein annotations for genome features.

**Collection name:** `genome_feature`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `feature_id` | `string` | Unique feature identifier |
| `genome_id` | `string` | Parent genome ID |
| `genome_name` | `string` | Parent genome name |
| `patric_id` | `string` | PATRIC/BRC feature ID |
| `brc_id` | `string` | BRC feature ID |
| `feature_type` | `string` | Type (CDS, tRNA, rRNA, etc.) |
| `annotation` | `string` | Annotation source |
| `gene` | `string` | Gene symbol |
| `product` | `string` | Product description |
| `start` | `number` | Start position |
| `end` | `number` | End position |
| `strand` | `string` | DNA strand (+/-) |
| `na_length` | `number` | Nucleotide sequence length |
| `aa_length` | `number` | Amino acid sequence length |
| `protein_id` | `string` | Protein accession |
| `go` | `string[]` | Gene Ontology terms |

**Example:**

```typescript
const features = await client.getGenomeFeatures('83332.12', {
  select: ['feature_id', 'gene', 'product'],
  limit: 100
});
```

---

### genome_sequence

Nucleotide sequences for genome contigs and chromosomes.

**Collection name:** `genome_sequence`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `sequence_id` | `string` | Unique sequence identifier |
| `genome_id` | `string` | Parent genome ID |
| `accession` | `string` | GenBank/RefSeq accession |
| `sequence_type` | `string` | Type (chromosome, plasmid, contig) |
| `description` | `string` | Sequence description |
| `length` | `number` | Sequence length |
| `gc_content` | `number` | GC content percentage |
| `sequence` | `string` | Nucleotide sequence |
| `sequence_md5` | `string` | MD5 hash of sequence |

---

### genome_amr

Antimicrobial resistance data for genomes.

**Collection name:** `genome_amr`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Unique AMR record ID |
| `genome_id` | `string` | Genome ID |
| `genome_name` | `string` | Genome name |
| `antibiotic` | `string` | Antibiotic name |
| `resistant_phenotype` | `string` | Resistance phenotype |
| `measurement` | `string` | Measurement type (MIC, disk diffusion) |
| `measurement_value` | `string` | Measurement value |
| `measurement_unit` | `string` | Measurement unit |
| `laboratory_typing_method` | `string` | Laboratory method |
| `computational_method` | `string` | Computational method |
| `source` | `string` | Data source |
| `evidence` | `string` | Evidence type |

---

### genome_typing

Genome typing results (MLST, cgMLST, etc.).

**Collection name:** `genome_typing`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `uuid` | `string` | Unique identifier |
| `genome_id` | `string` | Genome ID |
| `method` | `string` | Typing method |
| `scheme_name` | `string` | Typing scheme name |
| `sequence_type` | `string` | Sequence type result |
| `allele_profile` | `string` | Allele profile |

---

### feature_sequence

Nucleotide and protein sequences for features.

**Collection name:** `feature_sequence`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `md5` | `string` | MD5 hash identifier |
| `sequence_type` | `string` | Sequence type (dna, protein) |
| `sequence` | `string` | The sequence |

---

## Taxonomy

### taxonomy

NCBI Taxonomy hierarchy information.

**Collection name:** `taxonomy`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `taxon_id` | `string` | NCBI Taxonomy ID |
| `taxon_name` | `string` | Scientific name |
| `taxon_rank` | `string` | Taxonomic rank |
| `lineage` | `string` | Full lineage string |
| `lineage_ids` | `number[]` | Lineage taxon IDs |
| `lineage_names` | `string[]` | Lineage names |
| `lineage_ranks` | `string[]` | Lineage ranks |
| `parent_id` | `number` | Parent taxon ID |
| `genome_count` | `number` | Number of genomes |
| `genetic_code` | `number` | Genetic code table |

**Example:**

```typescript
const taxon = await client.getTaxonomy('1763');
console.log(taxon.taxon_name); // "Mycobacterium"
console.log(taxon.taxon_rank); // "genus"
```

---

## Functional Annotations

### pathway

KEGG pathway annotations for genome features.

**Collection name:** `pathway`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Unique identifier |
| `genome_id` | `string` | Genome ID |
| `feature_id` | `string` | Feature ID |
| `patric_id` | `string` | PATRIC ID |
| `pathway_id` | `string` | KEGG pathway ID |
| `pathway_name` | `string` | Pathway name |
| `pathway_class` | `string` | Pathway classification |
| `ec_number` | `string` | EC number |
| `ec_description` | `string` | EC description |

---

### pathway_ref

Reference data for KEGG pathways.

**Collection name:** `pathway_ref`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `pathway_id` | `string` | KEGG pathway ID |
| `pathway_name` | `string` | Pathway name |
| `pathway_class` | `string` | Pathway classification |
| `ec_number` | `string` | EC number |
| `ec_description` | `string` | EC description |

---

### subsystem

Subsystem annotations for genome features.

**Collection name:** `subsystem`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Unique identifier |
| `genome_id` | `string` | Genome ID |
| `feature_id` | `string` | Feature ID |
| `patric_id` | `string` | PATRIC ID |
| `subsystem_id` | `string` | Subsystem ID |
| `subsystem_name` | `string` | Subsystem name |
| `superclass` | `string` | Superclass |
| `class` | `string` | Class |
| `subclass` | `string` | Subclass |
| `role_id` | `string` | Role ID |
| `role_name` | `string` | Role name |
| `active` | `string` | Active status |

---

### subsystem_ref

Reference data for subsystems.

**Collection name:** `subsystem_ref`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `subsystem_id` | `string` | Subsystem ID |
| `subsystem_name` | `string` | Subsystem name |
| `superclass` | `string` | Superclass |
| `class` | `string` | Class |
| `subclass` | `string` | Subclass |
| `role_id` | `string[]` | Role IDs |
| `role_name` | `string[]` | Role names |
| `description` | `string` | Description |

---

### enzyme_class_ref

Enzyme classification reference data.

**Collection name:** `enzyme_class_ref`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `ec_number` | `string` | EC number |
| `ec_description` | `string` | EC description |
| `go` | `string[]` | Gene Ontology mappings |

---

### gene_ontology_ref

Gene Ontology reference data.

**Collection name:** `gene_ontology_ref`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `go_id` | `string` | GO identifier |
| `go_name` | `string` | GO term name |
| `ontology` | `string` | Ontology type (BP, MF, CC) |
| `definition` | `string` | Term definition |

---

## Protein Data

### protein_family_ref

Protein family reference data.

**Collection name:** `protein_family_ref`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `family_id` | `string` | Family ID |
| `family_type` | `string` | Family type (PLfam, PGfam) |
| `family_product` | `string` | Family product description |

---

### protein_feature

Protein domain and feature annotations.

**Collection name:** `protein_feature`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Unique identifier |
| `genome_id` | `string` | Genome ID |
| `feature_id` | `string` | Feature ID |
| `patric_id` | `string` | PATRIC ID |
| `interpro_id` | `string` | InterPro ID |
| `interpro_description` | `string` | InterPro description |
| `feature_type` | `string` | Feature type |
| `source` | `string` | Source database |
| `start` | `number` | Start position |
| `end` | `number` | End position |
| `e_value` | `string` | E-value |

---

### protein_structure

PDB protein structure data.

**Collection name:** `protein_structure`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `pdb_id` | `string` | PDB identifier |
| `title` | `string` | Structure title |
| `organism_name` | `string[]` | Source organisms |
| `taxon_id` | `number[]` | Taxonomy IDs |
| `genome_id` | `string` | Linked genome ID |
| `feature_id` | `string` | Linked feature ID |
| `method` | `string[]` | Experimental method |
| `resolution` | `string` | Resolution |
| `release_date` | `string` | Release date |

---

### ppi

Protein-protein interaction data.

**Collection name:** `ppi`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Unique identifier |
| `interactor_a` | `string` | Interactor A ID |
| `interactor_b` | `string` | Interactor B ID |
| `gene_a` | `string` | Gene A |
| `gene_b` | `string` | Gene B |
| `interaction_type` | `string[]` | Interaction types |
| `detection_method` | `string[]` | Detection methods |
| `evidence` | `string[]` | Evidence types |
| `pmid` | `string[]` | PubMed IDs |

---

## Specialty Genes

### sp_gene

Specialty gene annotations (virulence factors, antibiotic resistance, etc.).

**Collection name:** `sp_gene`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Unique identifier |
| `genome_id` | `string` | Genome ID |
| `feature_id` | `string` | Feature ID |
| `patric_id` | `string` | PATRIC ID |
| `property` | `string` | Property type |
| `source` | `string` | Source database |
| `source_id` | `string` | Source ID |
| `function` | `string` | Function |
| `classification` | `string[]` | Classifications |
| `antibiotics` | `string[]` | Related antibiotics |
| `identity` | `number` | Sequence identity |
| `query_coverage` | `number` | Query coverage |
| `evidence` | `string` | Evidence type |

---

### sp_gene_ref

Specialty gene reference data.

**Collection name:** `sp_gene_ref`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Unique identifier |
| `property` | `string` | Property type |
| `source` | `string` | Source database |
| `source_id` | `string` | Source ID |
| `gene_name` | `string` | Gene name |
| `organism` | `string` | Source organism |
| `product` | `string` | Product description |
| `classification` | `string[]` | Classifications |
| `antibiotics` | `string[]` | Related antibiotics |

---

### sp_gene_evidence

Evidence supporting specialty gene annotations.

**Collection name:** `sp_gene_evidence`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Unique identifier |
| `property` | `string` | Property type |
| `source` | `string` | Source database |
| `source_id` | `string` | Source ID |
| `pmid` | `string` | PubMed ID |
| `assertion` | `string` | Assertion type |
| `classification` | `string` | Classification |

---

## Antibiotics and AMR

### antibiotics

Antibiotic compound reference data.

**Collection name:** `antibiotics`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `pubchem_cid` | `string` | PubChem compound ID |
| `cas_id` | `string` | CAS registry number |
| `antibiotic_name` | `string` | Antibiotic name |
| `synonyms` | `string[]` | Synonyms |
| `molecular_formula` | `string` | Molecular formula |
| `molecular_weight` | `string` | Molecular weight |
| `mechanism_of_action` | `string[]` | Mechanisms of action |
| `pharmacological_classes` | `string[]` | Drug classes |
| `description` | `string[]` | Description |

---

## Epitopes and Immunology

### epitope

B-cell and T-cell epitope data.

**Collection name:** `epitope`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `epitope_id` | `string` | Epitope ID |
| `epitope_type` | `string` | Epitope type |
| `epitope_sequence` | `string` | Epitope sequence |
| `organism` | `string` | Source organism |
| `taxon_id` | `number` | Taxonomy ID |
| `protein_name` | `string` | Source protein |
| `protein_id` | `string` | Protein ID |
| `start` | `number` | Start position |
| `end` | `number` | End position |
| `host_name` | `string[]` | Host organisms |
| `total_assays` | `number` | Number of assays |

---

### epitope_assay

Epitope assay experimental data.

**Collection name:** `epitope_assay`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `assay_id` | `string` | Assay ID |
| `assay_type` | `string` | Assay type |
| `epitope_id` | `string` | Epitope ID |
| `epitope_sequence` | `string` | Epitope sequence |
| `assay_group` | `string` | Assay group |
| `assay_method` | `string` | Assay method |
| `assay_result` | `string` | Assay result |
| `mhc_allele` | `string` | MHC allele |
| `host_name` | `string` | Host organism |
| `pmid` | `string` | PubMed ID |

---

## Surveillance and Serology

### surveillance

Disease surveillance data.

**Collection name:** `surveillance`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Unique identifier |
| `sample_identifier` | `string` | Sample ID |
| `collection_date` | `string` | Collection date |
| `collection_country` | `string` | Collection country |
| `host_species` | `string` | Host species |
| `host_common_name` | `string` | Host common name |
| `host_health` | `string` | Host health status |
| `pathogen_test_type` | `string[]` | Test types |
| `pathogen_test_result` | `string[]` | Test results |
| `species` | `string` | Pathogen species |
| `strain` | `string` | Strain |
| `symptoms` | `string[]` | Symptoms |
| `diagnosis` | `string[]` | Diagnosis |

---

### serology

Serological test data.

**Collection name:** `serology`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Unique identifier |
| `sample_identifier` | `string` | Sample ID |
| `host_species` | `string` | Host species |
| `collection_date` | `string` | Collection date |
| `collection_country` | `string` | Collection country |
| `test_type` | `string` | Test type |
| `test_antigen` | `string` | Test antigen |
| `test_result` | `string` | Test result |
| `test_interpretation` | `string` | Interpretation |
| `test_pathogen` | `string` | Target pathogen |

---

## Transcriptomics

### experiment

General experiment metadata.

**Collection name:** `experiment`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `exp_id` | `string` | Experiment ID |
| `exp_name` | `string` | Experiment name |
| `exp_title` | `string` | Experiment title |
| `exp_description` | `string` | Description |
| `exp_type` | `string` | Experiment type |
| `organism` | `string[]` | Organisms |
| `strain` | `string[]` | Strains |
| `pmid` | `string` | PubMed ID |
| `samples` | `number` | Number of samples |
| `biosets` | `number` | Number of biosets |

---

### transcriptomics_experiment

Transcriptomics experiment data.

**Collection name:** `transcriptomics_experiment`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `eid` | `string` | Experiment ID |
| `accession` | `string` | GEO/ArrayExpress accession |
| `title` | `string` | Experiment title |
| `description` | `string` | Description |
| `organism` | `string[]` | Organisms |
| `strain` | `string[]` | Strains |
| `condition` | `string[]` | Experimental conditions |
| `samples` | `number` | Number of samples |
| `genes` | `number` | Number of genes |
| `pmid` | `string` | PubMed ID |

---

### transcriptomics_sample

Transcriptomics sample data.

**Collection name:** `transcriptomics_sample`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `eid` | `number` | Experiment ID |
| `pid` | `string` | Sample ID |
| `samples` | `string` | Sample name |
| `organism` | `string` | Organism |
| `strain` | `string` | Strain |
| `condition` | `string` | Condition |
| `platform` | `string` | Platform |
| `genes` | `number` | Number of genes |

---

### transcriptomics_gene

Gene-level transcriptomics data.

**Collection name:** `transcriptomics_gene`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Unique identifier |
| `eid` | `number` | Experiment ID |
| `genome_id` | `string` | Genome ID |
| `feature_id` | `string` | Feature ID |
| `patric_id` | `string` | PATRIC ID |
| `organism` | `string` | Organism |
| `condition` | `string` | Condition |
| `log_ratio` | `number` | Log ratio |
| `z_score` | `number` | Z-score |

---

## Biosets

### bioset

Bioset metadata.

**Collection name:** `bioset`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `bioset_id` | `string` | Bioset ID |
| `bioset_name` | `string` | Bioset name |
| `bioset_type` | `string` | Bioset type |
| `bioset_description` | `string` | Description |
| `exp_id` | `string` | Experiment ID |
| `organism` | `string` | Organism |
| `strain` | `string` | Strain |
| `entity_type` | `string` | Entity type |
| `entity_count` | `string` | Entity count |

---

### bioset_result

Bioset result data.

**Collection name:** `bioset_result`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Unique identifier |
| `bioset_id` | `string` | Bioset ID |
| `entity_id` | `string` | Entity ID |
| `entity_name` | `string` | Entity name |
| `feature_id` | `string` | Feature ID |
| `patric_id` | `string` | PATRIC ID |
| `gene` | `string` | Gene |
| `product` | `string` | Product |
| `log2_fc` | `number` | Log2 fold change |
| `p_value` | `number` | P-value |
| `z_score` | `number` | Z-score |

---

## Viral Data

### strain

Viral strain data (primarily influenza).

**Collection name:** `strain`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Unique identifier |
| `taxon_id` | `number` | Taxonomy ID |
| `strain` | `string` | Strain name |
| `subtype` | `string` | Subtype |
| `h_type` | `number` | H type |
| `n_type` | `number` | N type |
| `genome_ids` | `string[]` | Genome IDs |
| `host_name` | `string` | Host |
| `isolation_country` | `string` | Country |
| `collection_date` | `string` | Collection date |

---

### spike_lineage

SARS-CoV-2 spike lineage data.

**Collection name:** `spike_lineage`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Unique identifier |
| `lineage` | `string` | Lineage name |
| `country` | `string` | Country |
| `month` | `string` | Month |
| `total_isolates` | `number` | Total isolates |
| `lineage_count` | `number` | Lineage count |
| `prevalence` | `number` | Prevalence |
| `growth_rate` | `number` | Growth rate |
| `lineage_of_concern` | `string` | Concern status |

---

### spike_variant

SARS-CoV-2 spike variant data.

**Collection name:** `spike_variant`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Unique identifier |
| `aa_variant` | `string` | Amino acid variant |
| `country` | `string` | Country |
| `month` | `string` | Month |
| `total_isolates` | `number` | Total isolates |
| `prevalence` | `number` | Prevalence |
| `growth_rate` | `number` | Growth rate |

---

### sequence_feature

Sequence feature annotations.

**Collection name:** `sequence_feature`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Unique identifier |
| `genome_id` | `string` | Genome ID |
| `feature_id` | `string` | Feature ID |
| `sf_id` | `string` | Sequence feature ID |
| `sf_name` | `string` | Feature name |
| `sf_category` | `string` | Category |
| `start` | `number` | Start position |
| `end` | `number` | End position |
| `aa_variant` | `string` | Amino acid variant |

---

### sequence_feature_vt

Sequence feature variant type data.

**Collection name:** `sequence_feature_vt`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Unique identifier |
| `sf_id` | `string` | Sequence feature ID |
| `sf_name` | `string` | Feature name |
| `sfvt_id` | `string` | Variant type ID |
| `sfvt_variations` | `string` | Variations |
| `sfvt_genome_count` | `string` | Genome count |

---

## Reference Data

### id_ref

Cross-reference ID mappings.

**Collection name:** `id_ref`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Unique identifier |
| `uniprotkb_accession` | `string` | UniProtKB accession |
| `id_type` | `string` | ID type |
| `id_value` | `string` | ID value |

---

### misc_niaid_sgc

NIAID Structural Genomics Center data.

**Collection name:** `misc_niaid_sgc`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `target_id` | `string` | Target ID |
| `target_status` | `string` | Target status |
| `genus` | `string` | Genus |
| `species` | `string` | Species |
| `strain` | `string` | Strain |
| `has_clones` | `string` | Has clones |
| `has_proteins` | `string` | Has proteins |

---

### structured_assertion

Structured assertion data.

**Collection name:** `structured_assertion`

**Key fields:**

| Field | Type | Description |
|-------|------|-------------|
| `id` | `string` | Unique identifier |
| `feature_id` | `string` | Feature ID |
| `patric_id` | `string` | PATRIC ID |
| `source` | `string` | Source |
| `property` | `string` | Property |
| `value` | `string` | Value |
| `evidence_code` | `string` | Evidence code |
| `pmid` | `string` | PubMed ID |
