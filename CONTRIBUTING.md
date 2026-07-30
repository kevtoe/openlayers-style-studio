# Contributing

OpenLayers Style Studio is intentionally a focused experimental tool. Small,
well-explained improvements are easier to review than broad rewrites.

## Before opening a pull request

1. Create a branch from `main`.
2. Keep the change within the public, general-purpose scope of the project.
3. Add or update tests when behaviour changes.
4. Run the complete quality gate:

   ```sh
   corepack enable
   pnpm install
   pnpm check
   ```

5. Describe what changed, why it matters and how you verified it.

Do not commit credentials, private datasets, client material or generated build
output. By contributing, you agree that your contribution is licensed under the
MIT licence in this repository.
