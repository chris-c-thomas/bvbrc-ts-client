# Getting Started

This guide covers installation, configuration, and basic usage of the BV-BRC TypeScript Client.

## Table of Contents

- [Install](#install)
- [Setup](#setup)
- [Config Options](#config-options)
- [Making a Request](#making-a-request)
- [Understanding Results](#understanding-results)
- [Additional Documentation](#additional-documentation)

## Install

Install the package using npm:

```bash
npm install bvbrc-ts-client
```

Or using yarn:

```bash
yarn add bvbrc-ts-client
```

Or using pnpm:

```bash
pnpm add bvbrc-ts-client
```

## Setup

Import and instantiate the client:

```typescript
import { BVBRCClient } from 'bvbrc-ts-client';

// Create a client with default settings
const client = new BVBRCClient();
```

By default, the client connects to the production BV-BRC API at `https://www.bv-brc.org/api`.

## Config Options

The `BVBRCClient` constructor accepts an optional configuration object:

```typescript
interface BVBRCClientConfig {
  baseUrl?: string;  // API endpoint URL
  token?: string;    // Authorization token for authenticated requests
}
```

### Using a Custom API Endpoint

For development or testing against a different server:

```typescript
const client = new BVBRCClient({
  baseUrl: 'https://your-bvbrc-instance.org/api'
});
```

### Using Authentication

For operations that require authentication (such as accessing private data or managing permissions):

```typescript
const client = new BVBRCClient({
  token: 'your-authorization-token'
});
```

You can also set or update the token after initialization:

```typescript
client.setToken('your-authorization-token');
```

### Using the init() Method

The client can be reinitialized with a new endpoint at any time:

```typescript
const client = new BVBRCClient();

// Later, reinitialize with a different endpoint
client.init('https://different-project.org/api', 'optional-token');
```

## Making a Request

### Retrieving a Single Record

Use the `get()` method to fetch a single record by its ID:

```typescript
import { BVBRCClient } from 'bvbrc-ts-client';

const client = new BVBRCClient();

// Get a specific genome
const genome = await client.getGenome('83332.12');
console.log(genome.genome_name);  // "Mycobacterium tuberculosis H37Rv"
console.log(genome.genome_length); // 4411532
```

### Querying Multiple Records

Use the `query()` method to search for records matching specific criteria:

```typescript
// Query genomes from human hosts
const result = await client.queryGenomes('eq(host_name,Human)', {
  limit: 10
});

console.log(`Total matches: ${result.total}`);
console.log(`Returned: ${result.items.length}`);

for (const genome of result.items) {
  console.log(`${genome.genome_id}: ${genome.genome_name}`);
}
```

### Using the Type-Safe Query Builder

For better type safety and IDE support, use the RQL builder:

```typescript
import { BVBRCClient, rql } from 'bvbrc-ts-client';

const client = new BVBRCClient();

const query = rql('genome')
  .eq('host_name', 'Human')
  .gt('genome_length', 1000000)
  .select(['genome_id', 'genome_name', 'genome_length'])
  .limit(10);

const result = await client.queryGenomes(query);
```

## Understanding Results

Query methods return a `QueryResult` object containing:

```typescript
interface QueryResult<T> {
  items: T[];      // Array of matching records
  start: number;   // Starting offset (0-based)
  end: number;     // Ending offset
  total: number;   // Total number of matching records
  length: number;  // Number of items in this result
  hasMore: boolean; // Whether more results are available
}
```

### Checking for More Results

```typescript
const result = await client.queryGenomes('eq(host_name,Human)', { limit: 100 });

if (result.hasMore) {
  console.log(`Showing ${result.length} of ${result.total} results`);
  // Fetch the next page
  const nextPage = await client.queryGenomes('eq(host_name,Human)', {
    limit: 100,
    start: result.end + 1
  });
}
```

## Additional Documentation

- [API Reference](api-reference.md)
- [RQL Query Builder](rql-builder.md)
- [Data Types Reference](data-types.md)
- [Examples](examples.md)
- [Error Handling](error-handling.md)
