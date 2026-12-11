---
"@rinci/utils": major
"@rinci/styles": major
"@rinci/ui": major
"@rinci/forms": major
"@rinci/query": major
"@rinci/solid": minor
"@rinci/vue": minor
"@rinci/svelte": minor
"@rinci/mcp": minor
---

First release under the `@rinci` scope. The React packages were published as `@almach/*` before; their API is unchanged, so migrating is a rename of the import paths.

- New default theme from the RINCI brand: ink and paper neutrals, the signal accent on focus rings, Geist type, an 8px base radius and a softer layered shadow scale.
- Fields show focus as a coloured border with a soft halo instead of an offset ring.
- Cards, dialogs, popovers and tooltips use the new radius and elevation scale.
- New `@rinci/styles`: the theme tokens (`theme.css`) and framework-neutral class recipes. `@rinci/ui/styles` now imports its tokens from it.
- New adapters built on Ark UI: `@rinci/solid`, `@rinci/vue` and `@rinci/svelte`, released as 0.1.0 while they settle. They cover a core set of 20 components; React keeps the full set.
- New `@rinci/mcp` 0.1.0: an MCP server that gives coding agents the component API, the blocks and the install steps.
- The React packages share one version number, and so do the three adapters.
- `exports` lists `types` before `import`, packages declare `sideEffects`, and each one ships a README and licence.
