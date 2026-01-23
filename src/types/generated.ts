/**
 * Auto-generated TypeScript types for BV-BRC Data API
 * Generated from Solr managed-schema files
 *
 * Generated at: 2026-01-22T04:46:36.487Z
 * DO NOT EDIT MANUALLY - Run `npm run generate-types` to regenerate
 */

/* eslint-disable @typescript-eslint/no-empty-interface */

/**
 * Antibiotics - Auto-generated from Solr schema
 * Collection: antibiotics
 */
export interface Antibiotics {
	pubchem_cid?: string;
	pubchem_cid_i?: number;
	cas_id?: string;
	antibiotic_name?: string;
	synonyms?: string[];
	molecular_formula?: string;
	molecular_weight?: string;
	inchi_key?: string;
	canonical_smiles?: string;
	isomeric_smiles?: string;
	description?: string[];
	pharmacology?: string[];
	pharmacological_classes?: string[];
	mechanism_of_action?: string[];
	drugbank_interactions?: string[];
	atc_classification?: string[];
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
}

/**
 * Bioset - Auto-generated from Solr schema
 * Collection: bioset
 */
export interface Bioset {
	bioset_id?: string;
	study_name?: string;
	study_title?: string;
	study_description?: string;
	study_pi?: string;
	study_institution?: string;
	exp_id?: string;
	exp_name?: string;
	exp_title?: string;
	exp_type?: string;
	bioset_name?: string;
	bioset_description?: string;
	bioset_type?: string;
	analysis_method?: string;
	bioset_criteria?: string;
	result_type?: string;
	protocol?: string[];
	bioset_result?: string[];
	organism?: string;
	strain?: string;
	taxon_id?: number;
	taxon_lineage_ids?: string[];
	genome_id?: string[];
	analysis_group_1?: string;
	analysis_group_2?: string;
	treatment_type?: string;
	treatment_name?: string;
	treatment_amount?: string;
	treatment_duration?: string;
	entity_type?: string;
	entity_count?: string;
	additional_metadata?: string[];
	additional_data?: string[];
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
}

/**
 * BiosetResult - Auto-generated from Solr schema
 * Collection: bioset_result
 */
export interface BiosetResult {
	id?: string;
	exp_id?: string;
	exp_name?: string;
	exp_title?: string;
	exp_type?: string;
	bioset_id?: string;
	bioset_name?: string;
	bioset_description?: string;
	bioset_type?: string;
	result_type?: string;
	organism?: string;
	strain?: string;
	taxon_id?: number;
	genome_id?: string[];
	treatment_type?: string;
	treatment_name?: string;
	treatment_amount?: string;
	treatment_duration?: string;
	entity_type?: string;
	entity_id?: string;
	entity_name?: string;
	feature_id?: string;
	patric_id?: string;
	locus_tag?: string;
	gene_id?: string;
	protein_id?: string;
	uniprot_id?: string;
	other_ids?: string[];
	gene?: string;
	product?: string;
	counts?: number;
	fpkm?: number;
	tpm?: number;
	log2_fc?: number;
	other_value?: number;
	p_value?: number;
	z_score?: number;
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
}

/**
 * EnzymeClassRef - Auto-generated from Solr schema
 * Collection: enzyme_class_ref
 */
export interface EnzymeClassRef {
	ec_number?: string;
	ec_description?: string;
	go?: string[];
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
}

/**
 * Epitope - Auto-generated from Solr schema
 * Collection: epitope
 */
export interface Epitope {
	epitope_id?: string;
	epitope_type?: string;
	epitope_sequence?: string;
	organism?: string;
	taxon_id?: number;
	taxon_lineage_ids?: string[];
	taxon_lineage_names?: string[];
	protein_name?: string;
	protein_id?: string;
	protein_accession?: string;
	start?: number;
	end?: number;
	host_name?: string[];
	total_assays?: number;
	assay_results?: string[];
	bcell_assays?: string;
	tcell_assays?: string;
	mhc_assays?: string;
	comments?: string[];
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
}

/**
 * EpitopeAssay - Auto-generated from Solr schema
 * Collection: epitope_assay
 */
export interface EpitopeAssay {
	assay_id?: string;
	assay_type?: string;
	epitope_id?: string;
	epitope_type?: string;
	epitope_sequence?: string;
	organism?: string;
	taxon_id?: number;
	taxon_lineage_ids?: string[];
	taxon_lineage_names?: string[];
	protein_name?: string;
	protein_id?: string;
	protein_accession?: string;
	pdb_id?: string;
	start?: number;
	end?: number;
	host_name?: string;
	host_taxon_id?: string;
	assay_group?: string;
	assay_method?: string;
	assay_result?: string;
	assay_measurement?: string;
	assay_measurement_unit?: string;
	mhc_allele?: string;
	mhc_allele_class?: string;
	pmid?: string;
	authors?: string;
	title?: string;
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
}

/**
 * Experiment - Auto-generated from Solr schema
 * Collection: experiment
 */
export interface Experiment {
	exp_id?: string;
	study_name?: string;
	study_title?: string;
	study_description?: string;
	study_pi?: string;
	study_institution?: string;
	exp_name?: string;
	exp_title?: string;
	exp_description?: string;
	exp_poc?: string;
	experimenters?: string;
	public_repository?: string;
	public_identifier?: string;
	pmid?: string;
	doi?: string;
	exp_type?: string;
	measurement_technique?: string;
	detection_instrument?: string;
	exp_protocol?: string[];
	organism?: string[];
	strain?: string[];
	taxon_id?: number[];
	taxon_lineage_ids?: string[];
	genome_id?: string[];
	treatment_type?: string[];
	treatment_name?: string[];
	treatment_amount?: string[];
	treatment_duration?: string[];
	samples?: number;
	biosets?: number;
	additional_metadata?: string[];
	additional_data?: string[];
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
}

/**
 * FeatureSequence - Auto-generated from Solr schema
 * Collection: feature_sequence
 */
export interface FeatureSequence {
	md5?: string;
	sequence_type?: string;
	sequence?: string;
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
}

/**
 * GeneOntologyRef - Auto-generated from Solr schema
 * Collection: gene_ontology_ref
 */
export interface GeneOntologyRef {
	go_id?: string;
	go_name?: string;
	ontology?: string;
	definition?: string;
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
}

/**
 * Genome - Auto-generated from Solr schema
 * Collection: genome
 */
export interface Genome {
	genome_id?: string;
	/** @deprecated */
	p2_genome_id?: number;
	/** @deprecated */
	genome_name?: string;
	/** @deprecated */
	common_name?: string;
	/** @deprecated */
	organism_name?: string;
	/** @deprecated */
	other_names?: string[];
	taxon_id?: number;
	taxon_lineage_ids?: string[];
	taxon_lineage_names?: string[];
	superkingdom?: string;
	kingdom?: string;
	phylum?: string;
	class?: string;
	order?: string;
	family?: string;
	genus?: string;
	species?: string;
	genome_status?: string;
	strain?: string;
	serovar?: string;
	biovar?: string;
	pathovar?: string;
	mlst?: string;
	cgmlst_id?: string;
	cgmlst_hc0?: string;
	cgmlst_hc2?: string;
	cgmlst_hc5?: string;
	cgmlst_hc10?: string;
	cgmlst_hc20?: string;
	cgmlst_hc50?: string;
	cgmlst_hc100?: string;
	segment?: string;
	subtype?: string;
	h_type?: number;
	n_type?: number;
	h1_clade_global?: string[];
	h1_clade_us?: string[];
	h3_clade?: string[];
	h5_clade?: string[];
	ph1n1_like?: string;
	lineage?: string;
	clade?: string;
	subclade?: string;
	other_typing?: string[];
	culture_collection?: string;
	type_strain?: string;
	reference_genome?: string;
	completion_date?: string;
	publication?: string;
	authors?: string;
	bioproject_accession?: string;
	biosample_accession?: string;
	assembly_accession?: string;
	sra_accession?: string;
	ncbi_project_id?: string;
	refseq_project_id?: string;
	genbank_accessions?: string;
	refseq_accessions?: string;
	sequencing_centers?: string;
	sequencing_status?: string;
	sequencing_platform?: string;
	sequencing_depth?: string;
	assembly_method?: string;
	chromosomes?: number;
	plasmids?: number;
	segments?: number;
	contigs?: number;
	genome_length?: number;
	gc_content?: number;
	contig_l50?: number;
	contig_n50?: number;
	/** @deprecated */
	patric_cds?: number;
	/** @deprecated */
	refseq_cds?: number;
	trna?: number;
	rrna?: number;
	mat_peptide?: number;
	cds?: number;
	cds_ratio?: number;
	hypothetical_cds?: number;
	hypothetical_cds_ratio?: number;
	partial_cds?: number;
	partial_cds_ratio?: number;
	plfam_cds?: number;
	plfam_cds_ratio?: number;
	core_families?: number;
	core_family_ratio?: number;
	missing_core_family_ids?: string[];
	coarse_consistency?: number;
	fine_consistency?: number;
	checkm_completeness?: number;
	checkm_contamination?: number;
	genome_quality_flags?: string[];
	genome_quality?: string;
	nearest_genomes?: string[];
	outgroup_genomes?: string[];
	/** @deprecated */
	isolation_site?: string;
	/** @deprecated */
	isolation_source?: string;
	isolation_comments?: string;
	collection_date?: string;
	collection_year?: number;
	season?: string;
	isolation_country?: string;
	state_province?: string;
	county?: string;
	city?: string;
	geographic_group?: string;
	geographic_location?: string;
	/** @deprecated */
	latitude?: string;
	/** @deprecated */
	longitude?: string;
	/** @deprecated */
	altitude?: string;
	/** @deprecated */
	depth?: string;
	/** @deprecated */
	other_environmental?: string[];
	host_name?: string;
	host_common_name?: string;
	host_scientific_name?: string;
	host_gender?: string;
	host_age?: string;
	host_health?: string;
	host_group?: string;
	lab_host?: string;
	passage?: string;
	/** @deprecated */
	body_sample_site?: string;
	/** @deprecated */
	body_sample_subsite?: string;
	/** @deprecated */
	other_clinical?: string[];
	/** @deprecated */
	antimicrobial_resistance?: string[];
	/** @deprecated */
	antimicrobial_resistance_evidence?: string;
	/** @deprecated */
	phenotype?: string[];
	gram_stain?: string;
	cell_shape?: string;
	motility?: string;
	sporulation?: string;
	temperature_range?: string;
	optimal_temperature?: string;
	salinity?: string;
	oxygen_requirement?: string;
	habitat?: string;
	disease?: string[];
	additional_metadata?: string[];
	comments?: string[];
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
	public?: boolean;
	owner?: string;
	user_read?: string[];
	user_write?: string[];
}

/**
 * GenomeAmr - Auto-generated from Solr schema
 * Collection: genome_amr
 */
export interface GenomeAmr {
	id?: string;
	genome_id?: string;
	genome_name?: string;
	taxon_id?: number;
	antibiotic?: string;
	resistant_phenotype?: string;
	measurement?: string;
	measurement_sign?: string;
	measurement_value?: string;
	measurement_unit?: string;
	laboratory_typing_method?: string;
	laboratory_typing_method_version?: string;
	laboratory_typing_platform?: string;
	vendor?: string;
	computational_method?: string;
	computational_method_version?: string;
	computational_method_performance?: string;
	testing_standard?: string;
	testing_standard_year?: number;
	source?: string;
	pmid?: number[];
	evidence?: string;
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
	public?: boolean;
	owner?: string;
	user_read?: string[];
	user_write?: string[];
}

/**
 * GenomeFeature - Auto-generated from Solr schema
 * Collection: genome_feature
 */
export interface GenomeFeature {
	genome_id?: string;
	genome_name?: string;
	taxon_id?: number;
	sequence_id?: string;
	accession?: string;
	annotation?: string;
	feature_type?: string;
	feature_id?: string;
	/** @deprecated */
	p2_feature_id?: number;
	/** @deprecated */
	alt_locus_tag?: string;
	patric_id?: string;
	brc_id?: string;
	refseq_locus_tag?: string;
	protein_id?: string;
	gene_id?: number;
	uniprotkb_accession?: string;
	pdb_accession?: string[];
	start?: number;
	end?: number;
	strand?: string;
	location?: string;
	segments?: string[];
	codon_start?: number;
	na_length?: number;
	aa_length?: number;
	na_sequence_md5?: string;
	aa_sequence_md5?: string;
	gene?: string;
	product?: string;
	/** @deprecated */
	figfam_id?: string;
	/** @deprecated */
	plfam_id?: string;
	pgfam_id?: string;
	sog_id?: string;
	og_id?: string;
	go?: string[];
	property?: string[];
	notes?: string[];
	classifier_score?: number;
	classifier_round?: number;
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
	public?: boolean;
	owner?: string;
	user_read?: string[];
	user_write?: string[];
}

/**
 * GenomeSequence - Auto-generated from Solr schema
 * Collection: genome_sequence
 */
export interface GenomeSequence {
	genome_id?: string;
	genome_name?: string;
	taxon_id?: number;
	sequence_id?: string;
	/** @deprecated */
	p2_sequence_id?: number;
	/** @deprecated */
	accession?: string;
	gi?: number;
	sequence_type?: string;
	sequence_status?: string;
	mol_type?: string;
	topology?: string;
	description?: string;
	chromosome?: string;
	plasmid?: string;
	segment?: string;
	gc_content?: number;
	length?: number;
	sequence_md5?: string;
	sequence?: string;
	release_date?: string;
	version?: number;
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
	public?: boolean;
	owner?: string;
	user_read?: string[];
	user_write?: string[];
}

/**
 * GenomeTyping - Auto-generated from Solr schema
 * Collection: genome_typing
 */
export interface GenomeTyping {
	uuid?: string;
	genome_id?: string;
	genome_name?: string;
	taxon_id?: number;
	method?: string;
	scheme_id?: string;
	scheme_name?: string;
	scheme_source?: string;
	scheme_version?: string;
	sequence_type?: string;
	loci?: string;
	allele_profile?: string;
	loci_total?: number;
	loci_called?: number;
	loci_missing?: number;
	pct_called?: number;
	qc?: string;
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
	public?: boolean;
	owner?: string;
	user_read?: string[];
	user_write?: string[];
}

/**
 * IdRef - Auto-generated from Solr schema
 * Collection: id_ref
 */
export interface IdRef {
	id?: string;
	uniprotkb_accession?: string;
	id_type?: string;
	id_value?: string;
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
}

/**
 * MiscNiaidSgc - Auto-generated from Solr schema
 * Collection: misc_niaid_sgc
 */
export interface MiscNiaidSgc {
	target_id?: string;
	target_status?: string;
	selection_criteria?: string;
	genus?: string;
	species?: string;
	strain?: string;
	has_clones?: string;
	has_proteins?: string;
	gene_symbol_collection?: string[];
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
}

/**
 * Pathway - Auto-generated from Solr schema
 * Collection: pathway
 */
export interface Pathway {
	id?: string;
	genome_id?: string;
	genome_name?: string;
	taxon_id?: number;
	sequence_id?: string;
	accession?: string;
	annotation?: string;
	feature_id?: string;
	alt_locus_tag?: string;
	refseq_locus_tag?: string;
	patric_id?: string;
	gene?: string;
	product?: string;
	ec_number?: string;
	ec_description?: string;
	pathway_id?: string;
	pathway_name?: string;
	pathway_class?: string;
	genome_ec?: string;
	pathway_ec?: string;
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
	public?: boolean;
	owner?: string;
	user_read?: string[];
	user_write?: string[];
}

/**
 * PathwayRef - Auto-generated from Solr schema
 * Collection: pathway_ref
 */
export interface PathwayRef {
	id?: string;
	pathway_id?: string;
	pathway_name?: string;
	pathway_class?: string;
	ec_number?: string;
	ec_description?: string;
	map_type?: string;
	map_name?: string;
	map_location?: string[];
	occurrence?: number;
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
}

/**
 * Ppi - Auto-generated from Solr schema
 * Collection: ppi
 */
export interface Ppi {
	id?: string;
	interactor_a?: string;
	interactor_type_a?: string;
	interactor_desc_a?: string;
	domain_a?: string;
	taxon_id_a?: number;
	genome_id_a?: string;
	genome_name_a?: string;
	feature_id_a?: string;
	refseq_locus_tag_a?: string;
	gene_a?: string;
	interactor_b?: string;
	interactor_type_b?: string;
	interactor_desc_b?: string;
	domain_b?: string;
	taxon_id_b?: number;
	genome_id_b?: string;
	genome_name_b?: string;
	feature_id_b?: string;
	refseq_locus_tag_b?: string;
	gene_b?: string;
	category?: string;
	interaction_type?: string[];
	detection_method?: string[];
	evidence?: string[];
	pmid?: string[];
	source_db?: string[];
	source_id?: string[];
	score?: string[];
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
}

/**
 * ProteinFamilyRef - Auto-generated from Solr schema
 * Collection: protein_family_ref
 */
export interface ProteinFamilyRef {
	family_id?: string;
	family_type?: string;
	family_product?: string;
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
}

/**
 * ProteinFeature - Auto-generated from Solr schema
 * Collection: protein_feature
 */
export interface ProteinFeature {
	id?: string;
	genome_id?: string;
	genome_name?: string;
	taxon_id?: number;
	feature_id?: string;
	patric_id?: string;
	refseq_locus_tag?: string;
	aa_sequence_md5?: string;
	gene?: string;
	product?: string;
	interpro_id?: string;
	interpro_description?: string;
	feature_type?: string;
	source?: string;
	source_id?: string;
	description?: string;
	classification?: string[];
	score?: number;
	e_value?: string;
	evidence?: string;
	publication?: string[];
	start?: number;
	end?: number;
	segments?: string[];
	length?: number;
	sequence?: string;
	comments?: string[];
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
}

/**
 * ProteinStructure - Auto-generated from Solr schema
 * Collection: protein_structure
 */
export interface ProteinStructure {
	pdb_id?: string;
	title?: string;
	organism_name?: string[];
	taxon_id?: number[];
	taxon_lineage_ids?: string[];
	taxon_lineage_names?: string[];
	genome_id?: string;
	feature_id?: string;
	patric_id?: string;
	uniprotkb_accession?: string[];
	gene?: string[];
	product?: string[];
	sequence_md5?: string[];
	sequence?: string[];
	alignments?: string[];
	method?: string[];
	resolution?: string;
	pmid?: string[];
	institution?: string;
	authors?: string[];
	release_date?: string;
	file_path?: string;
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
}

/**
 * SequenceFeature - Auto-generated from Solr schema
 * Collection: sequence_feature
 */
export interface SequenceFeature {
	id?: string;
	genome_id?: string;
	genome_name?: string;
	taxon_id?: number;
	genbank_accession?: string;
	subtype?: string;
	segment?: string;
	feature_id?: string;
	patric_id?: string;
	refseq_locus_tag?: string;
	aa_sequence_md5?: string;
	gene?: string;
	product?: string;
	sf_id?: string;
	sf_name?: string;
	sf_category?: string;
	source?: string;
	source_id?: string;
	source_accession?: string[];
	source_strain?: string;
	source_aa_sequence?: string;
	source_sf_location?: string;
	evidence_code?: string;
	publication?: string[];
	start?: number;
	end?: number;
	segments?: string[];
	length?: number;
	sf_sequence?: string;
	sf_sequence_md5?: string;
	aa_variant?: string;
	variant_types?: string;
	additional_metadata?: string[];
	comments?: string[];
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
}

/**
 * SequenceFeatureVt - Auto-generated from Solr schema
 * Collection: sequence_feature_vt
 */
export interface SequenceFeatureVt {
	id?: string;
	sf_id?: string;
	sf_name?: string;
	sf_category?: string;
	sfvt_id?: string;
	sfvt_genome_count?: string;
	sfvt_genome_ids?: string[];
	sf_sequence?: string;
	sf_sequence_md5?: string;
	sfvt_sequence?: string;
	sfvt_sequence_md5?: string;
	sfvt_variations?: string;
	additional_metadata?: string[];
	comments?: string[];
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
}

/**
 * Serology - Auto-generated from Solr schema
 * Collection: serology
 */
export interface Serology {
	id?: string;
	taxon_lineage_ids?: string[];
	project_identifier?: string;
	contributing_institution?: string;
	sample_identifier?: string;
	sample_accession?: string;
	host_identifier?: string;
	host_type?: string[];
	host_species?: string;
	host_common_name?: string;
	host_sex?: string;
	host_age?: string;
	host_age_group?: string;
	host_health?: string;
	collection_country?: string;
	collection_state?: string;
	collection_city?: string;
	collection_date?: string;
	collection_year?: string;
	geographic_group?: string;
	test_type?: string;
	test_antigen?: string;
	test_result?: string;
	test_interpretation?: string;
	positive_definition?: string;
	test_pathogen?: string;
	strain?: string;
	serotype?: string[];
	virus_identifier?: string;
	genbank_accession?: string[];
	additional_metadata?: string[];
	comments?: string[];
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
}

/**
 * SpGene - Auto-generated from Solr schema
 * Collection: sp_gene
 */
export interface SpGene {
	id?: string;
	genome_id?: string;
	genome_name?: string;
	taxon_id?: number;
	feature_id?: string;
	alt_locus_tag?: string;
	refseq_locus_tag?: string;
	patric_id?: string;
	gene?: string;
	product?: string;
	property?: string;
	source?: string;
	property_source?: string;
	source_id?: string;
	organism?: string;
	function?: string;
	classification?: string[];
	antibiotics_class?: string;
	antibiotics?: string[];
	pmid?: string[];
	assertion?: string;
	query_coverage?: number;
	subject_coverage?: number;
	identity?: number;
	e_value?: string;
	same_species?: number;
	same_genus?: number;
	same_genome?: number;
	evidence?: string;
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
	public?: boolean;
	owner?: string;
	user_read?: string[];
	user_write?: string[];
}

/**
 * SpGeneEvidence - Auto-generated from Solr schema
 * Collection: sp_gene_evidence
 */
export interface SpGeneEvidence {
	id?: string;
	property?: string;
	source?: string;
	source_id?: string;
	pmid?: string;
	assertion?: string;
	classification?: string;
	specific_organism?: string;
	specific_host?: string;
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
}

/**
 * SpGeneRef - Auto-generated from Solr schema
 * Collection: sp_gene_ref
 */
export interface SpGeneRef {
	id?: string;
	property?: string;
	source?: string;
	source_id?: string;
	gene_name?: string;
	locus_tag?: string;
	gene_id?: string;
	gi?: string;
	genus?: string;
	species?: string;
	organism?: string;
	product?: string;
	function?: string;
	classification?: string[];
	antibiotics_class?: string;
	antibiotics?: string[];
	pmid?: string[];
	assertion?: string;
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
}

/**
 * SpikeLineage - Auto-generated from Solr schema
 * Collection: spike_lineage
 */
export interface SpikeLineage {
	id?: string;
	country?: string;
	region?: string;
	month?: string;
	total_isolates?: number;
	lineage_count?: number;
	prevalence?: number;
	growth_rate?: number;
	lineage?: string;
	sequence_features?: string[];
	lineage_of_concern?: string;
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
}

/**
 * SpikeVariant - Auto-generated from Solr schema
 * Collection: spike_variant
 */
export interface SpikeVariant {
	id?: string;
	country?: string;
	region?: string;
	month?: string;
	total_isolates?: number;
	lineage_count?: number;
	prevalence?: number;
	growth_rate?: number;
	aa_variant?: string;
	sequence_features?: string[];
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
}

/**
 * Strain - Auto-generated from Solr schema
 * Collection: strain
 */
export interface Strain {
	id?: string;
	taxon_id?: number;
	taxon_lineage_ids?: string[];
	taxon_lineage_names?: string[];
	family?: string;
	genus?: string;
	species?: string;
	strain?: string;
	subtype?: string;
	h_type?: number;
	n_type?: number;
	genome_ids?: string[];
	genbank_accessions?: string[];
	segment_count?: number;
	status?: string;
	host_group?: string;
	host_common_name?: string;
	host_name?: string;
	lab_host?: string;
	passage?: string;
	geographic_group?: string;
	isolation_country?: string;
	collection_year?: number;
	collection_date?: string;
	season?: string;
	"1_pb2"?: string[];
	"2_pb1"?: string[];
	"3_pa"?: string[];
	"4_ha"?: string[];
	"5_np"?: string[];
	"6_na"?: string[];
	"7_mp"?: string[];
	"8_ns"?: string[];
	s?: string[];
	m?: string[];
	l?: string[];
	other_segments?: string[];
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
	public?: boolean;
	owner?: string;
	user_read?: string[];
	user_write?: string[];
}

/**
 * StructuredAssertion - Auto-generated from Solr schema
 * Collection: structured_assertion
 */
export interface StructuredAssertion {
	id?: string;
	feature_id?: string;
	patric_id?: string;
	refseq_locus_tag?: string;
	source?: string;
	property?: string;
	value?: string;
	comment?: string;
	pmid?: string;
	evidence_code?: string;
	score?: string;
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
	public?: boolean;
	owner?: string;
	user_read?: string[];
	user_write?: string[];
}

/**
 * Subsystem - Auto-generated from Solr schema
 * Collection: subsystem
 */
export interface Subsystem {
	id?: string;
	genome_id?: string;
	genome_name?: string;
	taxon_id?: number;
	feature_id?: string;
	refseq_locus_tag?: string;
	patric_id?: string;
	gene?: string;
	product?: string;
	role_id?: string;
	role_name?: string;
	subsystem_id?: string;
	subsystem_name?: string;
	superclass?: string;
	class?: string;
	subclass?: string;
	active?: string;
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
	public?: boolean;
	owner?: string;
	user_read?: string[];
	user_write?: string[];
}

/**
 * SubsystemRef - Auto-generated from Solr schema
 * Collection: subsystem_ref
 */
export interface SubsystemRef {
	id?: string;
	subsystem_id?: string;
	subsystem_name?: string;
	superclass?: string;
	class?: string;
	subclass?: string;
	description?: string;
	pmid?: string[];
	role_id?: string[];
	role_name?: string[];
	notes?: string[];
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
}

/**
 * Surveillance - Auto-generated from Solr schema
 * Collection: surveillance
 */
export interface Surveillance {
	id?: string;
	taxon_lineage_ids?: string[];
	project_identifier?: string;
	contributing_institution?: string;
	sample_identifier?: string;
	sample_accession?: string;
	sample_material?: string;
	sample_transport_medium?: string;
	sample_receipt_date?: string;
	submission_date?: string;
	last_update_date?: string;
	longitudinal_study?: string;
	embargo_end_date?: string;
	collector_name?: string[];
	collector_institution?: string;
	contact_email_address?: string;
	collection_date?: string;
	collection_year?: string;
	collection_season?: string;
	days_elapsed_to_sample_collection?: string;
	collection_country?: string;
	collection_state_province?: string;
	collection_city?: string;
	collection_poi?: string;
	collection_latitude?: number;
	collection_longitude?: number;
	geographic_group?: string;
	pathogen_test_type?: string[];
	pathogen_test_result?: string[];
	pathogen_test_interpretation?: string[];
	species?: string;
	pathogen_type?: string;
	subtype?: string;
	strain?: string;
	sequence_accession?: string[];
	genome_id?: string[];
	host_identifier?: string;
	host_id_type?: string;
	host_species?: string;
	host_common_name?: string;
	host_group?: string;
	host_sex?: string;
	host_age?: string;
	host_race?: string[];
	host_ethnicity?: string[];
	host_height?: string;
	host_weight?: string;
	host_habitat?: string;
	host_natural_state?: string;
	host_capture_status?: string;
	host_health?: string;
	exposure?: string[];
	duration_of_exposure?: string[];
	exposure_type?: string[];
	use_of_personal_protective_equipment?: string[];
	primary_living_situation?: string;
	nursing_home_residence?: string;
	daycare_attendance?: string;
	travel_history?: string[];
	profession?: string;
	education?: string;
	pregnancy?: string;
	trimester_of_pregnancy?: string;
	breastfeeding?: string;
	hospitalized?: string;
	hospitalization_duration?: string;
	intensive_care_unit?: string;
	chest_imaging_interpretation?: string;
	ventilation?: string;
	oxygen_saturation?: string;
	ecmo?: string;
	dialysis?: string;
	disease_status?: string;
	days_elapsed_to_disease_status?: string;
	disease_severity?: string;
	alcohol_or_other_drug_dependence?: string;
	tobacco_use?: string;
	packs_per_day_for_how_many_years?: string;
	chronic_conditions?: string[];
	maintenance_medication?: string[];
	types_of_allergies?: string[];
	influenza_like_illness_over_the_past_year?: string;
	infections_within_five_years?: string[];
	human_leukocyte_antigens?: string;
	symptoms?: string[];
	onset_hours?: string;
	sudden_onset?: string;
	diagnosis?: string[];
	pre_visit_medications?: string[];
	post_visit_medications?: string[];
	treatment?: string[];
	initiation_of_treatment?: string[];
	duration_of_treatment?: string[];
	treatment_dosage?: string[];
	treatment_type?: string[];
	vaccination_type?: string;
	days_elapsed_to_vaccination?: string[];
	source_of_vaccine_information?: string[];
	vaccine_lot_number?: string[];
	vaccine_manufacturer?: string[];
	vaccine_dosage?: string[];
	other_vaccinations?: string;
	comments?: string[];
	additional_metadata?: string[];
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
}

/**
 * Taxonomy - Auto-generated from Solr schema
 * Collection: taxonomy
 */
export interface Taxonomy {
	taxon_id?: string;
	taxon_id_i?: number;
	taxon_name?: string;
	taxon_rank?: string;
	other_names?: string[];
	genetic_code?: number;
	lineage?: string;
	lineage_ids?: number[];
	lineage_names?: string[];
	lineage_ranks?: string[];
	parent_id?: number;
	division?: string;
	description?: string;
	genomes?: number;
	genomes_f?: string;
	genome_count?: number;
	genome_length_mean?: number;
	genome_length_sd?: number;
	cds_mean?: number;
	cds_sd?: number;
	hypothetical_cds_ratio_mean?: number;
	hypothetical_cds_ratio_sd?: number;
	plfam_cds_ratio_mean?: number;
	plfam_cds_ratio_sd?: number;
	core_families?: number;
	core_family_ids?: string[];
	_version_?: number;
}

/**
 * TranscriptomicsExperiment - Auto-generated from Solr schema
 * Collection: transcriptomics_experiment
 */
export interface TranscriptomicsExperiment {
	eid?: string;
	eid_i?: number;
	expid?: number;
	accession?: string;
	institution?: string;
	pi?: string;
	author?: string;
	pmid?: string;
	release_date?: string;
	title?: string;
	description?: string;
	organism?: string[];
	strain?: string[];
	mutant?: string[];
	timeseries?: string;
	condition?: string[];
	samples?: number;
	platforms?: number;
	genes?: number;
	genome_ids?: string[];
	additional_metadata?: string[];
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
}

/**
 * TranscriptomicsGene - Auto-generated from Solr schema
 * Collection: transcriptomics_gene
 */
export interface TranscriptomicsGene {
	id?: string;
	eid?: number;
	pid?: number;
	genome_id?: string;
	feature_id?: string;
	alt_locus_tag?: string;
	refseq_locus_tag?: string;
	patric_id?: string;
	accession?: string;
	expname?: string;
	pmid?: string;
	organism?: string;
	strain?: string;
	mutant?: string;
	condition?: string;
	timepoint?: string;
	avg_intensity?: number;
	log_ratio?: number;
	z_score?: number;
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
}

/**
 * TranscriptomicsSample - Auto-generated from Solr schema
 * Collection: transcriptomics_sample
 */
export interface TranscriptomicsSample {
	eid?: number;
	expid?: number;
	accession?: string;
	pid?: string;
	pid_i?: number;
	samples?: string;
	expname?: string;
	channels?: string;
	platform?: string;
	release_date?: string;
	pmid?: string;
	organism?: string;
	strain?: string;
	mutant?: string;
	condition?: string;
	timepoint?: string;
	expmean?: number;
	expstddev?: number;
	genes?: number;
	sig_log_ratio?: number;
	sig_z_score?: number;
	genome_ids?: string[];
	additional_metadata?: string[];
	_version_?: number;
	date_inserted?: string;
	date_modified?: string;
}

/**
 * Registry mapping collection names to their TypeScript types
 */
export interface DataTypeRegistry {
	antibiotics: Antibiotics;
	bioset: Bioset;
	bioset_result: BiosetResult;
	enzyme_class_ref: EnzymeClassRef;
	epitope: Epitope;
	epitope_assay: EpitopeAssay;
	experiment: Experiment;
	feature_sequence: FeatureSequence;
	gene_ontology_ref: GeneOntologyRef;
	genome: Genome;
	genome_amr: GenomeAmr;
	genome_feature: GenomeFeature;
	genome_sequence: GenomeSequence;
	genome_typing: GenomeTyping;
	id_ref: IdRef;
	misc_niaid_sgc: MiscNiaidSgc;
	pathway: Pathway;
	pathway_ref: PathwayRef;
	ppi: Ppi;
	protein_family_ref: ProteinFamilyRef;
	protein_feature: ProteinFeature;
	protein_structure: ProteinStructure;
	sequence_feature: SequenceFeature;
	sequence_feature_vt: SequenceFeatureVt;
	serology: Serology;
	sp_gene: SpGene;
	sp_gene_evidence: SpGeneEvidence;
	sp_gene_ref: SpGeneRef;
	spike_lineage: SpikeLineage;
	spike_variant: SpikeVariant;
	strain: Strain;
	structured_assertion: StructuredAssertion;
	subsystem: Subsystem;
	subsystem_ref: SubsystemRef;
	surveillance: Surveillance;
	taxonomy: Taxonomy;
	transcriptomics_experiment: TranscriptomicsExperiment;
	transcriptomics_gene: TranscriptomicsGene;
	transcriptomics_sample: TranscriptomicsSample;
}

/**
 * Union type of all valid data type names
 */
export type DataTypeName = keyof DataTypeRegistry;

/**
 * Array of all valid data type names
 */
export const DATA_TYPES: DataTypeName[] = [
	"antibiotics",
	"bioset",
	"bioset_result",
	"enzyme_class_ref",
	"epitope",
	"epitope_assay",
	"experiment",
	"feature_sequence",
	"gene_ontology_ref",
	"genome",
	"genome_amr",
	"genome_feature",
	"genome_sequence",
	"genome_typing",
	"id_ref",
	"misc_niaid_sgc",
	"pathway",
	"pathway_ref",
	"ppi",
	"protein_family_ref",
	"protein_feature",
	"protein_structure",
	"sequence_feature",
	"sequence_feature_vt",
	"serology",
	"sp_gene",
	"sp_gene_evidence",
	"sp_gene_ref",
	"spike_lineage",
	"spike_variant",
	"strain",
	"structured_assertion",
	"subsystem",
	"subsystem_ref",
	"surveillance",
	"taxonomy",
	"transcriptomics_experiment",
	"transcriptomics_gene",
	"transcriptomics_sample",
] as const;
