# BV-BRC TypeScript Client

A modern, strictly-typed TypeScript SDK for the [BV-BRC](https://www.bv-brc.org/) Data API.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Requirements](#requirements)
- [Installation](#installation)
- [Quick Start](#quick-start)
- [Documentation](#documentation)
- [Build](#build)
- [Project Structure](#project-structure)
- [Contributing](#contributing)
- [License](#license)

## Overview

The BV-BRC TypeScript Client provides a type-safe interface for accessing the BV-BRC Data API. It is designed as a modern replacement for the older [bvbrc_js_client](https://github.com/bv-brc/bvbrc_js_client) package.

## Features

- **Type Safety**: Auto-generated TypeScript interfaces for all data types
- **ESM Native**: Pure ECMAScript Modules with no CommonJS fallbacks
- **Zero Dependencies**: Uses native `fetch` API with no external HTTP libraries
- **Type-Safe Query Builder**: RQL query builder with full IntelliSense support
- **Pagination Support**: Built-in Content-Range header parsing for result pagination
- **Authentication**: Support for authenticated requests with token-based authorization

| Feature | bvbrc-js-client | bvbrc-ts-client |
|---------|-----------------|-----------------|
| Language | JavaScript (CommonJS) | TypeScript (ESM) |
| Module System | CommonJS (`require`) | ESM (`import`) |
| HTTP Client | `node-fetch` | Native `fetch` |
| Type Safety | None | Full TypeScript types |
| Class Name | `BVBRCClient` | `BVBRCClient` |
| Query Builder | None | `rql()` function |
| Browser Support | Limited | Full support |
| Node.js Support | All versions | 18.0.0+ |

## Requirements

- Node.js 18.0.0 or higher
- TypeScript 5.0 or higher (only for development)

## Installation

```bash
npm install bvbrc-ts-client
```

## Quick Start

```typescript
import { BVBRCClient, rql } from 'bvbrc-ts-client';

// Create a client instance
const client = new BVBRCClient();

// Get a single genome by ID
const genome = await client.getGenome('83332.12');
console.log(genome.genome_name); // Mycobacterium tuberculosis H37Rv

// Query genomes with an RQL string
const result = await client.queryGenomes('eq(host_name,Human)', { limit: 10 });
console.log(`Found ${result.total} genomes`);

// Use the type-safe RQL builder
const query = rql('genome')
  .eq('host_name', 'Human')
  .gt('genome_length', 1000000)
  .select(['genome_id', 'genome_name', 'host_name'])
  .limit(100);

const genomes = await client.queryGenomes(query);
```

## Documentation

Documentation is available in the `docs/` directory:

- **[Getting Started](docs/getting-started.md)**
- **[API Reference](docs/api-reference.md)**
- **[RQL Query Builder](docs/rql-builder.md)**
- **[Data Types Reference](docs/data-types.md)**
- **[Examples](docs/examples.md)**
- **[Error Handling](docs/error-handling.md)**
- **[Authentication](docs/authentication.md)**
- **[Schema Sync](docs/schema-sync.md)**

## Build

```bash
# Clone the repository
git clone https://github.com/chris-c-thomas/bvbrc-ts-client.git
cd bvbrc-ts-client

# Install dependencies
npm install

# Generate types from Solr schemas
npm run generate-types

# Build the package
npm run build

# Run tests
npm test

# Type check
npm run typecheck

# Biome Format
npm run format

# Biome Lint
npm run lint

# Biome Check
npm run check
```

## Project Structure

```text
bvbrc-ts-client/
├── src/
│   ├── client.ts          # Main BVBRCClient class
│   ├── rql-builder.ts     # RQL query builder
│   ├── query-result.ts    # Query result wrapper
│   ├── errors.ts          # Error classes
│   ├── permissions.ts     # Permission utilities
│   ├── index.ts           # Package exports
│   └── types/
│       ├── generated.ts   # Auto-generated type definitions
│       └── index.ts       # Type exports
├── scripts/
│   └── generate-types.ts  # Type generation script
├── test/
│   └── client.test.ts     # Test suite
├── docs/                  # Documentation
└── dist/                  # Built output (ESM)
```

## Contributing

---

## License

---
