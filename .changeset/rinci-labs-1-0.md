---
"@rinci-labs/utils": major
"@rinci-labs/ui": major
"@rinci-labs/forms": major
"@rinci-labs/query": major
---

First release under the `@rinci-labs` scope. The packages were published as `@almach/*` before; the API is unchanged, so migrating is a rename of the import paths.

- New default theme from the RINCI brand: ink and paper neutrals, the signal accent on focus rings, Geist type, an 8px base radius and a softer layered shadow scale.
- Fields show focus as a coloured border with a soft halo instead of an offset ring.
- Cards, dialogs, popovers and tooltips use the new radius and elevation scale.
- All four packages now share one version number.
- `exports` lists `types` before `import`, packages declare `sideEffects`, and each one ships a README and licence.
