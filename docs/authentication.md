# Authentication

This document describes how to use authenticated requests with the BV-BRC TypeScript Client.

## Table of Contents

- [Overview](#overview)
- [Obtaining a Token](#obtaining-a-token)
- [Using Authentication](#using-authentication)
- [Authenticated Operations](#authenticated-operations)
- [Managing Permissions](#managing-permissions)
- [Security Best Practices](#security-best-practices)

---

## Overview

The BV-BRC API supports authenticated requests using token-based authorization. Authentication is required for:

- Accessing private (non-public) genomes and data
- Modifying genome permissions
- Uploading or modifying data (through other BV-BRC services)

Public data is accessible without authentication.

---

## Obtaining a Token

Authentication tokens are obtained through the BV-BRC web application or authentication service. The token is a string that should be included in the `Authorization` header of API requests.

### From the BV-BRC Website

1. Log in to [BV-BRC](https://www.bv-brc.org/)
2. Access your account settings or developer tools
3. Generate or copy your API token

### Token Format

BV-BRC authentication tokens are typically in the format:

```text
un=username|tokenid=<uuid>|expiry=<timestamp>|client_id=<id>|token_type=Bearer|...
```

---

## Using Authentication

### At Construction Time

Provide the token when creating the client:

```typescript
import { BVBRCClient } from 'bvbrc-ts-client';

const client = new BVBRCClient({
  token: 'your-authentication-token'
});
```

### After Construction

Set or update the token using the `setToken()` method:

```typescript
import { BVBRCClient } from 'bvbrc-ts-client';

const client = new BVBRCClient();

// Later, after user logs in
client.setToken('your-authentication-token');
```

### Using init()

Reinitialize the client with a new endpoint and token:

```typescript
import { BVBRCClient } from 'bvbrc-ts-client';

const client = new BVBRCClient();

client.init('https://www.bv-brc.org/api', 'your-authentication-token');
```

---

## Authenticated Operations

### Accessing Private Genomes

Private genomes are only accessible to authenticated users with appropriate permissions:

```typescript
import { BVBRCClient, Unauthorized, NotFound } from 'bvbrc-ts-client';

const client = new BVBRCClient({
  token: 'your-authentication-token'
});

try {
  // This genome may be private
  const genome = await client.getGenome('private-genome-id');
  console.log(genome.genome_name);
} catch (error) {
  if (error instanceof Unauthorized) {
    console.log('You do not have permission to access this genome');
  } else if (error instanceof NotFound) {
    console.log('Genome not found');
  }
}
```

### Querying Private Data

When authenticated, queries will include both public and private data you have access to:

```typescript
import { BVBRCClient, rql } from 'bvbrc-ts-client';

const client = new BVBRCClient({
  token: 'your-authentication-token'
});

// This query includes your private genomes
const query = rql('genome')
  .eq('owner', 'your-username')
  .select(['genome_id', 'genome_name', 'public'])
  .limit(100);

const result = await client.queryGenomes(query);

for (const genome of result.items) {
  console.log(`${genome.genome_name} (public: ${genome.public})`);
}
```

---

## Managing Permissions

### Permission Levels

The client provides a `Permission` enum with three levels:

```typescript
import { Permission } from 'bvbrc-ts-client';

Permission.READ      // 'read' - Can view the genome
Permission.WRITE     // 'write' - Can view and modify the genome
Permission.UNCHANGED // 'unchanged' - Do not change existing permission
```

### Setting Genome Permissions

Use `setGenomePermissions()` to grant access to other users:

```typescript
import { BVBRCClient, Permission, Unauthorized } from 'bvbrc-ts-client';

const client = new BVBRCClient({
  token: 'your-authentication-token'
});

try {
  await client.setGenomePermissions('your-genome-id', [
    { user: 'colleague@example.com', permission: Permission.READ },
    { user: 'collaborator@example.com', permission: Permission.WRITE }
  ]);
  console.log('Permissions updated successfully');
} catch (error) {
  if (error instanceof Unauthorized) {
    console.log('You must be logged in to set permissions');
  }
}
```

### Setting Permissions on Multiple Genomes

You can set permissions on multiple genomes at once:

```typescript
import { BVBRCClient, Permission } from 'bvbrc-ts-client';

const client = new BVBRCClient({
  token: 'your-authentication-token'
});

const genomeIds = ['genome-1', 'genome-2', 'genome-3'];

await client.setGenomePermissions(genomeIds, [
  { user: 'team@example.com', permission: Permission.READ }
]);
```

### Using Permission Labels

You can also use human-readable permission labels:

```typescript
import { BVBRCClient } from 'bvbrc-ts-client';

const client = new BVBRCClient({
  token: 'your-authentication-token'
});

await client.setGenomePermissions('genome-id', [
  { user: 'user@example.com', permission: 'Can view' },
  { user: 'admin@example.com', permission: 'Can edit' }
]);
```

Supported labels:

- `'Can view'` - Read access
- `'Can edit'` - Write access
- `'Varies'` - Unchanged
- `'r'` - Read access
- `'w'` - Write access

### Reading Permissions from Query Results

Genome records include permission fields that indicate access levels:

```typescript
import { BVBRCClient, rql } from 'bvbrc-ts-client';

const client = new BVBRCClient({
  token: 'your-authentication-token'
});

const query = rql('genome')
  .eq('genome_id', 'your-genome-id')
  .select(['genome_id', 'genome_name', 'public', 'owner', 'user_read', 'user_write']);

const result = await client.queryGenomes(query);
const genome = result.items[0];

console.log(`Owner: ${genome.owner}`);
console.log(`Public: ${genome.public}`);
console.log(`Read access: ${genome.user_read?.join(', ')}`);
console.log(`Write access: ${genome.user_write?.join(', ')}`);
```

### Converting Permission Fields

Use `solrPermsToObjects()` to convert the raw permission fields to a more usable format:

```typescript
import { BVBRCClient } from 'bvbrc-ts-client';

const client = new BVBRCClient({
  token: 'your-authentication-token'
});

const result = await client.queryGenomes('eq(genome_id,your-genome-id)', {
  select: ['genome_id', 'user_read', 'user_write']
});

const permissions = client.solrPermsToObjects(result.items);

for (const perm of permissions) {
  console.log(`${perm.user}: ${perm.perm}`);
}
```

---

## Security Best Practices

### Never Hardcode Tokens

Do not include tokens directly in your source code:

```typescript
// BAD - Do not do this
const client = new BVBRCClient({
  token: 'un=username|tokenid=12345|...'
});

// GOOD - Use environment variables
const client = new BVBRCClient({
  token: process.env.BVBRC_TOKEN
});
```

### Use Environment Variables

Store tokens in environment variables:

```bash
# .env.local (do not commit this file)
BVBRC_TOKEN=your-token-here
```

```typescript
// Load from environment
import { BVBRCClient } from 'bvbrc-ts-client';

const client = new BVBRCClient({
  token: process.env.BVBRC_TOKEN
});
```

### Keep Tokens Secure

- Never commit tokens to version control
- Add `.env.local` to your `.gitignore`
- Rotate tokens periodically
- Use the minimum permission level needed
- Revoke tokens when no longer needed

### Handle Token Expiration

Tokens may expire. Handle this gracefully:

```typescript
import { BVBRCClient, Unauthorized } from 'bvbrc-ts-client';

const client = new BVBRCClient({
  token: process.env.BVBRC_TOKEN
});

async function fetchWithTokenRefresh() {
  try {
    return await client.queryGenomes('eq(host_name,Human)');
  } catch (error) {
    if (error instanceof Unauthorized) {
      // Token may be expired
      const newToken = await refreshToken(); // Your refresh logic
      client.setToken(newToken);

      // Retry the request
      return await client.queryGenomes('eq(host_name,Human)');
    }
    throw error;
  }
}
```

### Server-Side Only

When building web applications, keep tokens on the server side:

```typescript
// app/api/genomes/route.ts (Next.js API Route)
import { NextResponse } from 'next/server';
import { BVBRCClient } from 'bvbrc-ts-client';

export async function GET() {
  // Token is only used on the server
  const client = new BVBRCClient({
    token: process.env.BVBRC_TOKEN
  });

  const result = await client.queryGenomes('eq(host_name,Human)', {
    limit: 100
  });

  // Return only the data, not the token
  return NextResponse.json(result.items);
}
```

### Validate User Access

When building multi-user applications, validate that users should have access to the data they request:

```typescript
import { BVBRCClient, NotFound, Unauthorized } from 'bvbrc-ts-client';

async function getGenomeForUser(genomeId: string, userToken: string) {
  const client = new BVBRCClient({ token: userToken });

  try {
    const genome = await client.getGenome(genomeId);

    // Additional validation if needed
    if (!genome.public && genome.owner !== getCurrentUser()) {
      throw new Error('Access denied');
    }

    return genome;
  } catch (error) {
    if (error instanceof Unauthorized || error instanceof NotFound) {
      throw new Error('Genome not accessible');
    }
    throw error;
  }
}
```
