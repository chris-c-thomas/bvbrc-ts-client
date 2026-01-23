# Error Handling

This document describes the error types provided by the BV-BRC TypeScript Client and strategies for handling them effectively.

## Table of Contents

- [Error Types](#error-types)
- [Handling Errors](#handling-errors)
- [Error Recovery Strategies](#error-recovery-strategies)
- [Logging and Debugging](#logging-and-debugging)

---

## Error Types

The client exports several custom error classes that provide specific information about different failure conditions.

### NotFound

Thrown when a requested resource does not exist (HTTP 404).

```typescript
import { NotFound } from 'bvbrc-ts-client';

class NotFound extends Error {
  readonly statusCode = 404;
  readonly name = 'NotFound';
}
```

**Common causes:**

- Invalid genome ID
- Deleted or non-existent record
- Typo in the identifier

**Example:**

```typescript
import { BVBRCClient, NotFound } from 'bvbrc-ts-client';

const client = new BVBRCClient();

try {
  const genome = await client.getGenome('invalid-id');
} catch (error) {
  if (error instanceof NotFound) {
    console.log('Genome not found:', error.message);
    // Handle missing genome gracefully
  }
}
```

---

### InvalidDataType

Thrown when an invalid collection name is specified.

```typescript
import { InvalidDataType } from 'bvbrc-ts-client';

class InvalidDataType extends Error {
  readonly statusCode = 400;
  readonly name = 'InvalidDataType';
}
```

**Common causes:**

- Typo in collection name
- Using a deprecated collection name
- Attempting to access a non-existent collection

**Example:**

```typescript
import { BVBRCClient, InvalidDataType } from 'bvbrc-ts-client';

const client = new BVBRCClient();

try {
  // 'genomes' is incorrect - should be 'genome'
  const result = await client.query('genomes' as any, 'keyword(test)');
} catch (error) {
  if (error instanceof InvalidDataType) {
    console.log('Invalid data type:', error.message);
    // Show user-friendly error message
  }
}
```

---

### InvalidQueryLanguage

Thrown when an invalid query language is specified.

```typescript
import { InvalidQueryLanguage } from 'bvbrc-ts-client';

class InvalidQueryLanguage extends Error {
  readonly statusCode = 400;
  readonly name = 'InvalidQueryLanguage';
}
```

**Common causes:**

- Specifying a query language other than 'rql' or 'solr'
- Using Solr syntax with methods that require RQL

**Example:**

```typescript
import { BVBRCClient, InvalidQueryLanguage } from 'bvbrc-ts-client';

const client = new BVBRCClient();

try {
  const result = await client.query('genome', 'test', {
    queryLang: 'graphql' as any // Invalid
  });
} catch (error) {
  if (error instanceof InvalidQueryLanguage) {
    console.log('Invalid query language:', error.message);
  }
}
```

---

### ClientNotInitialized

Thrown when attempting to use the client before it has been properly initialized.

```typescript
import { ClientNotInitialized } from 'bvbrc-ts-client';

class ClientNotInitialized extends Error {
  readonly statusCode = 400;
  readonly name = 'ClientNotInitialized';
}
```

**Common causes:**

- Creating a client without configuration and forgetting to call `init()`
- Using a client instance before async initialization completes

**Example:**

```typescript
import { BVBRCClient, ClientNotInitialized } from 'bvbrc-ts-client';

// This scenario is rare with the current implementation,
// as the client initializes with defaults automatically
```

---

### ApiError

Thrown for general API request failures not covered by other error types.

```typescript
import { ApiError } from 'bvbrc-ts-client';

class ApiError extends Error {
  readonly statusCode: number;
  readonly statusText: string;
  readonly name = 'ApiError';
}
```

**Properties:**

- `statusCode` - The HTTP status code
- `statusText` - The HTTP status message

**Common causes:**

- Server errors (5xx status codes)
- Rate limiting (429)
- Bad request syntax (400)
- Service unavailable (503)

**Example:**

```typescript
import { BVBRCClient, ApiError } from 'bvbrc-ts-client';

const client = new BVBRCClient();

try {
  const result = await client.queryGenomes('invalid(syntax)');
} catch (error) {
  if (error instanceof ApiError) {
    console.log(`API Error: ${error.statusCode} ${error.statusText}`);

    if (error.statusCode >= 500) {
      console.log('Server error - try again later');
    } else if (error.statusCode === 429) {
      console.log('Rate limited - slow down requests');
    }
  }
}
```

---

### Unauthorized

Thrown when authentication is required but not provided, or when the provided credentials are invalid.

```typescript
import { Unauthorized } from 'bvbrc-ts-client';

class Unauthorized extends Error {
  readonly statusCode = 401;
  readonly name = 'Unauthorized';
}
```

**Common causes:**

- Missing authorization token for protected operations
- Expired or invalid token
- Insufficient permissions

**Example:**

```typescript
import { BVBRCClient, Unauthorized, Permission } from 'bvbrc-ts-client';

const client = new BVBRCClient(); // No token

try {
  await client.setGenomePermissions('83332.12', [
    { user: 'user@example.com', permission: Permission.READ }
  ]);
} catch (error) {
  if (error instanceof Unauthorized) {
    console.log('Authentication required:', error.message);
    // Prompt user to log in
  }
}
```

---

## Handling Errors

### Basic Try-Catch

```typescript
import {
  BVBRCClient,
  NotFound,
  InvalidDataType,
  ApiError,
  Unauthorized
} from 'bvbrc-ts-client';

const client = new BVBRCClient();

async function fetchGenome(id: string) {
  try {
    const genome = await client.getGenome(id);
    return genome;
  } catch (error) {
    if (error instanceof NotFound) {
      console.error(`Genome ${id} not found`);
      return null;
    }

    if (error instanceof ApiError) {
      console.error(`API error: ${error.statusCode}`);
      throw error; // Re-throw for upstream handling
    }

    // Unknown error
    console.error('Unexpected error:', error);
    throw error;
  }
}
```

### Type-Safe Error Checking

```typescript
import {
  BVBRCClient,
  NotFound,
  InvalidDataType,
  InvalidQueryLanguage,
  ClientNotInitialized,
  ApiError,
  Unauthorized
} from 'bvbrc-ts-client';

type BVBRCError =
  | NotFound
  | InvalidDataType
  | InvalidQueryLanguage
  | ClientNotInitialized
  | ApiError
  | Unauthorized;

function isBVBRCError(error: unknown): error is BVBRCError {
  return (
    error instanceof NotFound ||
    error instanceof InvalidDataType ||
    error instanceof InvalidQueryLanguage ||
    error instanceof ClientNotInitialized ||
    error instanceof ApiError ||
    error instanceof Unauthorized
  );
}

async function safeQuery() {
  const client = new BVBRCClient();

  try {
    return await client.queryGenomes('eq(host_name,Human)');
  } catch (error) {
    if (isBVBRCError(error)) {
      // Handle known errors
      console.error(`BV-BRC Error [${error.name}]: ${error.message}`);
    } else {
      // Handle unknown errors
      console.error('Unknown error:', error);
    }
    throw error;
  }
}
```

### Error Handling Wrapper

```typescript
import { BVBRCClient, NotFound, ApiError } from 'bvbrc-ts-client';

type Result<T, E = Error> =
  | { success: true; data: T }
  | { success: false; error: E };

async function tryFetch<T>(
  fn: () => Promise<T>
): Promise<Result<T>> {
  try {
    const data = await fn();
    return { success: true, data };
  } catch (error) {
    return { success: false, error: error as Error };
  }
}

// Usage
const client = new BVBRCClient();

const result = await tryFetch(() => client.getGenome('83332.12'));

if (result.success) {
  console.log('Genome:', result.data.genome_name);
} else {
  console.error('Failed:', result.error.message);
}
```

---

## Error Recovery Strategies

### Retry with Exponential Backoff

```typescript
import { BVBRCClient, ApiError } from 'bvbrc-ts-client';

async function withRetry<T>(
  fn: () => Promise<T>,
  maxRetries = 3,
  baseDelay = 1000
): Promise<T> {
  let lastError: Error | undefined;

  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (error) {
      lastError = error as Error;

      // Only retry on server errors
      if (error instanceof ApiError && error.statusCode >= 500) {
        if (attempt < maxRetries) {
          const delay = baseDelay * Math.pow(2, attempt);
          console.log(`Retry ${attempt + 1}/${maxRetries} in ${delay}ms`);
          await new Promise((resolve) => setTimeout(resolve, delay));
          continue;
        }
      }

      throw error;
    }
  }

  throw lastError;
}

// Usage
const client = new BVBRCClient();

const genome = await withRetry(() => client.getGenome('83332.12'));
```

### Fallback Values

```typescript
import { BVBRCClient, NotFound } from 'bvbrc-ts-client';
import type { Genome } from 'bvbrc-ts-client';

const client = new BVBRCClient();

async function getGenomeOrDefault(
  id: string,
  defaultValue: Partial<Genome> = {}
): Promise<Partial<Genome>> {
  try {
    return await client.getGenome(id);
  } catch (error) {
    if (error instanceof NotFound) {
      return defaultValue;
    }
    throw error;
  }
}

// Usage
const genome = await getGenomeOrDefault('unknown-id', {
  genome_name: 'Unknown Genome',
  genome_status: 'Not Found'
});
```

### Circuit Breaker Pattern

```typescript
import { BVBRCClient, ApiError } from 'bvbrc-ts-client';

class CircuitBreaker {
  private failures = 0;
  private lastFailure: number | null = null;
  private readonly threshold = 5;
  private readonly resetTimeout = 30000; // 30 seconds

  isOpen(): boolean {
    if (this.failures < this.threshold) {
      return false;
    }

    if (this.lastFailure && Date.now() - this.lastFailure > this.resetTimeout) {
      this.reset();
      return false;
    }

    return true;
  }

  recordFailure(): void {
    this.failures++;
    this.lastFailure = Date.now();
  }

  recordSuccess(): void {
    this.reset();
  }

  reset(): void {
    this.failures = 0;
    this.lastFailure = null;
  }
}

const circuitBreaker = new CircuitBreaker();
const client = new BVBRCClient();

async function protectedQuery<T>(fn: () => Promise<T>): Promise<T> {
  if (circuitBreaker.isOpen()) {
    throw new Error('Circuit breaker is open - service unavailable');
  }

  try {
    const result = await fn();
    circuitBreaker.recordSuccess();
    return result;
  } catch (error) {
    if (error instanceof ApiError && error.statusCode >= 500) {
      circuitBreaker.recordFailure();
    }
    throw error;
  }
}

// Usage
const result = await protectedQuery(() =>
  client.queryGenomes('eq(host_name,Human)')
);
```

---

## Logging and Debugging

### Creating a Logged Client Wrapper

```typescript
import { BVBRCClient, type QueryOptions } from 'bvbrc-ts-client';

class LoggedBVBRCClient {
  private client: BVBRCClient;
  private logger: (msg: string) => void;

  constructor(
    config?: ConstructorParameters<typeof BVBRCClient>[0],
    logger = console.log
  ) {
    this.client = new BVBRCClient(config);
    this.logger = logger;
  }

  async getGenome(id: string) {
    this.logger(`[BV-BRC] getGenome: ${id}`);
    const start = Date.now();

    try {
      const result = await this.client.getGenome(id);
      this.logger(`[BV-BRC] getGenome completed in ${Date.now() - start}ms`);
      return result;
    } catch (error) {
      this.logger(`[BV-BRC] getGenome failed: ${(error as Error).message}`);
      throw error;
    }
  }

  async queryGenomes(query: Parameters<typeof this.client.queryGenomes>[0], options?: QueryOptions) {
    this.logger(`[BV-BRC] queryGenomes: ${query}`);
    const start = Date.now();

    try {
      const result = await this.client.queryGenomes(query, options);
      this.logger(
        `[BV-BRC] queryGenomes returned ${result.length} of ${result.total} in ${Date.now() - start}ms`
      );
      return result;
    } catch (error) {
      this.logger(`[BV-BRC] queryGenomes failed: ${(error as Error).message}`);
      throw error;
    }
  }
}
```

### Error Reporting

```typescript
import {
  BVBRCClient,
  NotFound,
  ApiError,
  Unauthorized
} from 'bvbrc-ts-client';

interface ErrorReport {
  timestamp: string;
  type: string;
  message: string;
  statusCode?: number;
  stack?: string;
}

function createErrorReport(error: unknown): ErrorReport {
  const report: ErrorReport = {
    timestamp: new Date().toISOString(),
    type: 'UnknownError',
    message: String(error)
  };

  if (error instanceof Error) {
    report.type = error.name;
    report.message = error.message;
    report.stack = error.stack;
  }

  if (error instanceof ApiError) {
    report.statusCode = error.statusCode;
  }

  if (error instanceof NotFound) {
    report.statusCode = 404;
  }

  if (error instanceof Unauthorized) {
    report.statusCode = 401;
  }

  return report;
}

// Usage
const client = new BVBRCClient();

try {
  await client.getGenome('invalid');
} catch (error) {
  const report = createErrorReport(error);
  console.error('Error Report:', JSON.stringify(report, null, 2));

  // Send to error tracking service
  // await errorTracker.report(report);
}
```
