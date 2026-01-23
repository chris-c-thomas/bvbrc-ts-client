# RQL Query Builder

The RQL (Resource Query Language) Builder provides a type-safe, fluent API for constructing queries against the BV-BRC Data API.

## Table of Contents

- [Overview](#overview)
- [Creating a Query Builder](#creating-a-query-builder)
- [Comparison Operators](#comparison-operators)
- [Logical Operators](#logical-operators)
- [Result Modifiers](#result-modifiers)
- [Special Operators](#special-operators)
- [Building the Query String](#building-the-query-string)
- [Type Safety](#type-safety)
- [RQL Syntax Reference](#rql-syntax-reference)

## Overview

The RQL Builder helps you construct queries with:

- Full TypeScript type checking on field names
- IDE autocompletion for collection-specific fields
- Automatic encoding of special characters
- Chainable method syntax

## Creating a Query Builder

Use the `rql()` function to create a new builder for a specific collection:

```typescript
import { rql } from 'bvbrc-ts-client';

// Create a builder for the genome collection
const query = rql('genome');

// The collection is stored for type inference
console.log(query.getCollection()); // 'genome'
```

## Comparison Operators

### eq() - Equality

Match records where a field equals a specific value.

```typescript
const query = rql('genome')
  .eq('host_name', 'Human')
  .eq('genome_status', 'Complete');
```

**Generated RQL:** `eq(host_name,Human)&eq(genome_status,Complete)`

### ne() - Not Equal

Match records where a field does not equal a value.

```typescript
const query = rql('genome')
  .ne('genome_status', 'WGS');
```

**Generated RQL:** `ne(genome_status,WGS)`

### gt() - Greater Than

Match records where a numeric field is greater than a value.

```typescript
const query = rql('genome')
  .gt('genome_length', 1000000);
```

**Generated RQL:** `gt(genome_length,1000000)`

### ge() - Greater Than or Equal

Match records where a numeric field is greater than or equal to a value.

```typescript
const query = rql('genome')
  .ge('contigs', 1);
```

**Generated RQL:** `ge(contigs,1)`

### lt() - Less Than

Match records where a numeric field is less than a value.

```typescript
const query = rql('genome')
  .lt('contigs', 100);
```

**Generated RQL:** `lt(contigs,100)`

### le() - Less Than or Equal

Match records where a numeric field is less than or equal to a value.

```typescript
const query = rql('genome')
  .le('gc_content', 50);
```

**Generated RQL:** `le(gc_content,50)`

### in() - Value in Array

Match records where a field value is in a specified array.

```typescript
const query = rql('genome')
  .in('taxon_id', [1763, 1773, 77643]);
```

**Generated RQL:** `in(taxon_id,(1763,1773,77643))`

### like() - Pattern Matching

Match records where a field matches a pattern with wildcards.

```typescript
const query = rql('genome')
  .like('genome_name', 'Mycobacterium*');
```

**Generated RQL:** `like(genome_name,Mycobacterium*)`

## Logical Operators

### and() - Logical AND

Combine multiple conditions with AND logic.

```typescript
const query = rql('genome')
  .and(
    'eq(host_name,Human)',
    'gt(genome_length,1000000)'
  );
```

**Generated RQL:** `and(eq(host_name,Human),gt(genome_length,1000000))`

### or() - Logical OR

Combine multiple conditions with OR logic.

```typescript
const query = rql('genome')
  .or(
    'eq(host_name,Human)',
    'eq(host_name,Mouse)'
  );
```

**Generated RQL:** `or(eq(host_name,Human),eq(host_name,Mouse))`

## Result Modifiers

### select() - Choose Fields

Specify which fields to include in the response.

```typescript
const query = rql('genome')
  .eq('host_name', 'Human')
  .select(['genome_id', 'genome_name', 'host_name', 'genome_length']);
```

**Generated RQL:** `eq(host_name,Human)&select(genome_id,genome_name,host_name,genome_length)`

### sort() - Order Results

Sort results by one or more fields. Prefix with `-` for descending order, `+` (or no prefix) for ascending.

```typescript
const query = rql('genome')
  .eq('host_name', 'Human')
  .sort(['-genome_length', '+genome_name']);
```

**Generated RQL:** `eq(host_name,Human)&sort(-genome_length,+genome_name)`

### limit() - Limit Results

Limit the number of results returned, optionally with an offset for pagination.

```typescript
// Limit to 100 results
const query1 = rql('genome')
  .eq('host_name', 'Human')
  .limit(100);

// Limit to 100 results, starting at offset 200
const query2 = rql('genome')
  .eq('host_name', 'Human')
  .limit(100, 200);
```

**Generated RQL:**

- Query 1: `eq(host_name,Human)&limit(100)`
- Query 2: `eq(host_name,Human)&limit(100,200)`

### facet() - Aggregate by Field

Create faceted aggregations on one or more fields.

```typescript
const query = rql('genome')
  .eq('host_name', 'Human')
  .facet(['genus', 'species'], { mincount: 1, limit: 100 });
```

**Generated RQL:** `eq(host_name,Human)&facet((genus,species),(mincount,1),(limit,100))`

## Special Operators

### keyword() - Full-Text Search

Perform a full-text search across indexed fields.

```typescript
const query = rql('genome')
  .keyword('tuberculosis');
```

**Generated RQL:** `keyword(tuberculosis)`

### genomeGroup() - Reference a Genome Group

Reference a saved genome group by workspace path.

```typescript
const query = rql('genome_feature')
  .genomeGroup('/username@patricbrc.org/home/MyGenomes');
```

**Generated RQL:** `GenomeGroup(/username@patricbrc.org/home/MyGenomes)`

### featureGroup() - Reference a Feature Group

Reference a saved feature group by workspace path.

```typescript
const query = rql('genome_feature')
  .featureGroup('/username@patricbrc.org/home/MyFeatures');
```

**Generated RQL:** `FeatureGroup(/username@patricbrc.org/home/MyFeatures)`

### raw() - Add Raw RQL

Add a raw RQL expression for operators not covered by the builder.

```typescript
const query = rql('genome')
  .eq('host_name', 'Human')
  .raw('between(collection_year,2020,2024)');
```

**Generated RQL:** `eq(host_name,Human)&between(collection_year,2020,2024)`

## Building the Query String

### toString()

Convert the builder to an RQL query string.

```typescript
const query = rql('genome')
  .eq('host_name', 'Human')
  .gt('genome_length', 1000000)
  .select(['genome_id', 'genome_name'])
  .limit(100);

console.log(query.toString());
// Output: eq(host_name,Human)&gt(genome_length,1000000)&select(genome_id,genome_name)&limit(100)
```

### Using with the Client

The builder can be passed directly to query methods:

```typescript
import { BVBRCClient, rql } from 'bvbrc-ts-client';

const client = new BVBRCClient();

const query = rql('genome')
  .eq('host_name', 'Human')
  .limit(10);

// No need to call toString() - the client handles it
const result = await client.queryGenomes(query);
```

## Type Safety

The RQL builder provides compile-time type checking for field names:

```typescript
const query = rql('genome')
  .eq('host_name', 'Human')     // Valid field
  .eq('invalid_field', 'value'); // TypeScript error: not a valid field
```

This helps catch typos and ensures you are using valid field names for each collection.

## RQL Syntax Reference

For reference, here is the complete RQL syntax supported by the BV-BRC API:

| Operator | Syntax | Description |
|----------|--------|-------------|
| `eq` | `eq(field,value)` | Equality |
| `ne` | `ne(field,value)` | Not equal |
| `gt` | `gt(field,value)` | Greater than |
| `ge` | `ge(field,value)` | Greater than or equal |
| `lt` | `lt(field,value)` | Less than |
| `le` | `le(field,value)` | Less than or equal |
| `in` | `in(field,(v1,v2,...))` | Value in array |
| `like` | `like(field,pattern)` | Pattern matching (wildcards: `*`) |
| `keyword` | `keyword(text)` | Full-text search |
| `and` | `and(cond1,cond2,...)` | Logical AND |
| `or` | `or(cond1,cond2,...)` | Logical OR |
| `select` | `select(f1,f2,...)` | Select fields |
| `sort` | `sort(+f1,-f2,...)` | Sort results (+ asc, - desc) |
| `limit` | `limit(count,offset)` | Pagination |
| `facet` | `facet((fields),(options))` | Faceted aggregation |
| `GenomeGroup` | `GenomeGroup(path)` | Reference genome group |
| `FeatureGroup` | `FeatureGroup(path)` | Reference feature group |

### Special Characters

The builder automatically encodes special characters that have meaning in RQL:

- Parentheses: `(` `)`
- Comma: `,`
- Ampersand: `&`
- Pipe: `|`
- Equals: `=`
- Comparison: `<` `>`
- Exclamation: `!`
- Asterisk: `*`
- Spaces

For example:

```typescript
const query = rql('genome')
  .eq('genome_name', 'Escherichia coli (strain K-12)');

console.log(query.toString());
// Output: eq(genome_name,Escherichia%20coli%20%28strain%20K-12%29)
```
