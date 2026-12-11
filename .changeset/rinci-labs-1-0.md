---
"@rinci-labs/utils": major
"@rinci-labs/styles": major
"@rinci-labs/ui": major
"@rinci-labs/forms": major
"@rinci-labs/query": major
"@rinci-labs/solid": major
"@rinci-labs/vue": major
"@rinci-labs/svelte": major
"@rinci-labs/mcp": major
---

First release under the `@rinci-labs` scope. The React packages were published as `@almach/*` before; their API is unchanged, so migrating is a rename of the import paths.

- New default theme from the RINCI brand: ink and paper neutrals, the signal accent on focus rings, Geist type, an 8px base radius and a softer layered shadow scale.
- Fields show focus as a coloured border with a soft halo instead of an offset ring.
- Cards, dialogs, popovers and tooltips use the new radius and elevation scale.
- New `@rinci-labs/styles`: the theme tokens (`theme.css`) and framework-neutral class recipes. `@rinci-labs/ui/styles` now imports its tokens from it.
- New adapters built on Ark UI: `@rinci-labs/solid`, `@rinci-labs/vue` and `@rinci-labs/svelte`. They cover a core set of 20 components; React keeps the full set.
- New `@rinci-labs/mcp`: an MCP server that gives coding agents the component API, the blocks and the install steps.
- All packages now share one version number.
- `exports` lists `types` before `import`, packages declare `sideEffects`, and each one ships a README and licence.
