# Schema Synchronization

The TypeScript types in this SDK are generated from the Solr schemas in the [BV-BRC-Solr](https://github.com/BV-BRC/BV-BRC-Solr) repository.

When schemas change upstream, the types must be regenerated. Below is the current development approach as well as two potentional strategies for maintaining this connection.

## Current Approach

For now the workspace assumes `bvbrc-solr` is cloned as a sibling directory:

```
bvbrc-workspace/
├── bvbrc-ts-client/    # This repository
├── bvbrc-solr/         # Cloned separately
└── ...
```

Run `npm run generate-types` manually after pulling schema updates.

## Option 1: Git Submodule (Manual Sync)

Add `bvbrc-solr` as a Git submodule within this repository:

```bash
# Add the submodule
git submodule add https://github.com/BV-BRC/BV-BRC-Solr.git bvbrc-solr

# Initialize and fetch submodule content
git submodule update --init --recursive
```

After adding the submodule, update `scripts/generate-types.ts` to use the local path:

```typescript
// Change from:
const SOLR_DIR = join(__dirname, '../../bvbrc-solr');

// To:
const SOLR_DIR = join(__dirname, '../bvbrc-solr');
```

**To update schemas:**

```bash
# Pull latest schema changes
cd bvbrc-solr
git pull origin master
cd ..

# Regenerate types
npm run generate-types

# Commit both the submodule pointer and generated types
git add bvbrc-solr src/types/generated.ts
git commit -m "chore: update solr schemas and regenerate types"
```

## Option 2: GitHub Actions (Automated Sync)

Create a workflow that automatically detects schema changes and opens a PR.

**`.github/workflows/sync-schemas.yml`:**

```yaml
name: Sync Solr Schemas

on:
  schedule:
    # Run weekly on Monday at 9am UTC
    - cron: '0 9 * * 1'
  workflow_dispatch: # Allow manual trigger
  repository_dispatch:
    types: [solr-schema-updated]

jobs:
  sync-schemas:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout bvbrc-ts-client
        uses: actions/checkout@v4

      - name: Checkout bvbrc-solr
        uses: actions/checkout@v4
        with:
          repository: BV-BRC/BV-BRC-Solr
          path: bvbrc-solr
          ref: master

      - name: Setup Node.js
        uses: actions/setup-node@v4
        with:
          node-version: '20'
          cache: 'npm'

      - name: Install dependencies
        run: npm ci

      - name: Generate types
        run: npm run generate-types

      - name: Check for changes
        id: changes
        run: |
          if git diff --quiet src/types/generated.ts; then
            echo "changed=false" >> $GITHUB_OUTPUT
          else
            echo "changed=true" >> $GITHUB_OUTPUT
          fi

      - name: Create Pull Request
        if: steps.changes.outputs.changed == 'true'
        uses: peter-evans/create-pull-request@v6
        with:
          token: ${{ secrets.GITHUB_TOKEN }}
          commit-message: 'chore: regenerate types from updated Solr schemas'
          title: 'chore: Sync Solr schema types'
          body: |
            This PR was automatically generated to sync TypeScript types with upstream Solr schema changes.
            
            **Review the changes in `src/types/generated.ts`** before merging.
          branch: chore/sync-solr-schemas
          delete-branch: true
```

**Optional:** Trigger from BV-BRC-Solr repository

To trigger the workflow immediately when schemas change, add this step to a workflow in the `BV-BRC-Solr` repository:

```yaml
- name: Trigger TS Client sync
  uses: peter-evans/repository-dispatch@v3
  with:
    token: ${{ secrets.CROSS_REPO_TOKEN }}
    repository: chris-c-thomas/bvbrc-ts-client
    event-type: solr-schema-updated
```

> **Note:** This requires a Personal Access Token with `repo` scope stored as a secret.
