# @rinci/forms

> Entries above the line below are `@rinci/forms`. Everything under it was published as `@almach/forms`, before the move to the `@rinci` scope.

---

## 1.3.0

### Patch Changes

- Updated dependencies [[`0c638b5`](https://github.com/rinci-labs/base/commit/0c638b5b5e90c2f9e39d72050c082c4ac3182837)]:
  - @rinci/ui@1.3.0
  - @rinci/utils@1.3.0

## 1.2.1

### Patch Changes

- Updated dependencies []:
  - @rinci/ui@1.2.1
  - @rinci/utils@1.2.1

## 1.2.0

### Patch Changes

- [#23](https://github.com/rinci-labs/base/pull/23) [`20c2670`](https://github.com/rinci-labs/base/commit/20c2670a650e66333ab7a851c88491bdf0ae4fd4) Thanks [@rafaalrazzak](https://github.com/rafaalrazzak)! - New `TextInput` (`@rinci/ui/text-input`) and `InputDate` (`@rinci/ui/input-date`). `Input` still carries `Input.Date`, `Input.DateRange`, `Input.Currency` and `Input.Color`, so importing it loads the calendar and the colour picker too. For a plain text box, import `TextInput` instead: same props, same look. `TextField` of `@rinci/forms` no longer loads the calendar and the colour picker.
- Updated dependencies [[`4fdb9b5`](https://github.com/rinci-labs/base/commit/4fdb9b5f26503e0f8844bf4a94071a836cdf29d7), [`20c2670`](https://github.com/rinci-labs/base/commit/20c2670a650e66333ab7a851c88491bdf0ae4fd4), [`faf769e`](https://github.com/rinci-labs/base/commit/faf769e722bffadb5541c8d731d3cfd66d04c2ff), [`20c2670`](https://github.com/rinci-labs/base/commit/20c2670a650e66333ab7a851c88491bdf0ae4fd4), [`20c2670`](https://github.com/rinci-labs/base/commit/20c2670a650e66333ab7a851c88491bdf0ae4fd4), [`1003529`](https://github.com/rinci-labs/base/commit/1003529d496aa687c97f01ecc5fd776174e11f9e)]:
  - @rinci/ui@1.2.0
  - @rinci/utils@1.2.0

## 1.1.0

### Patch Changes

- Updated dependencies [[`5b5c658`](https://github.com/rinci-labs/base/commit/5b5c6585ffb5e500f59f3d7c60c84b6eb92c0e31)]:
  - @rinci/ui@1.1.0
  - @rinci/utils@1.1.0

## 1.0.4

### Patch Changes

- Updated dependencies []:
  - @rinci/ui@1.0.4
  - @rinci/utils@1.0.4

## 1.0.3

### Patch Changes

- Updated dependencies [[`46c4fc4`](https://github.com/rinci-labs/base/commit/46c4fc40427ee074e7b7e9736ccd0f2db85a7be1)]:
  - @rinci/ui@1.0.3
  - @rinci/utils@1.0.3

## 1.0.2

### Patch Changes

- Updated dependencies [[`158c73c`](https://github.com/rinci-labs/base/commit/158c73c65c23c5a5966f3b91ce60a640e50c7da0)]:
  - @rinci/ui@1.0.2
  - @rinci/utils@1.0.2

## 1.0.1

### Patch Changes

- [#10](https://github.com/rinci-labs/base/pull/10) [`fae6170`](https://github.com/rinci-labs/base/commit/fae6170d321096d9eeb823b5057b55bfcfc82a7b) Thanks [@rafaalrazzak](https://github.com/rafaalrazzak)! - Published from the release workflow through npm trusted publishing, so this version carries a provenance attestation. The previous version was published by hand and has none.
- Updated dependencies [[`fae6170`](https://github.com/rinci-labs/base/commit/fae6170d321096d9eeb823b5057b55bfcfc82a7b)]:
  - @rinci/utils@1.0.1
  - @rinci/ui@1.0.1

## 1.0.0

### Major Changes

- [#3](https://github.com/rinci-labs/base/pull/3) [`208c795`](https://github.com/rinci-labs/base/commit/208c79540c5e93c26c8b3919fbbe178db90385c7) Thanks [@rafaalrazzak](https://github.com/rafaalrazzak)! - First release under the `@rinci` scope. The React packages were published as `@almach/*` before; their API is unchanged, so migrating is a rename of the import paths.

  - New default theme from the RINCI brand: ink and paper neutrals, the signal accent on focus rings, Geist type, an 8px base radius and a softer layered shadow scale.
  - Fields show focus as a coloured border with a soft halo instead of an offset ring.
  - Cards, dialogs, popovers and tooltips use the new radius and elevation scale.
  - New `@rinci/styles`: the theme tokens (`theme.css`) and framework-neutral class recipes. `@rinci/ui/styles` now imports its tokens from it.
  - New adapters built on Ark UI: `@rinci/solid`, `@rinci/vue` and `@rinci/svelte`, released as 0.1.0 while they settle. They cover a core set of 20 components; React keeps the full set.
  - New `@rinci/mcp` 0.1.0: an MCP server that gives coding agents the component API, the blocks and the install steps.
  - The React packages share one version number, and so do the three adapters.
  - `exports` lists `types` before `import`, packages declare `sideEffects`, and each one ships a README and licence.

### Patch Changes

- Updated dependencies [[`208c795`](https://github.com/rinci-labs/base/commit/208c79540c5e93c26c8b3919fbbe178db90385c7)]:
  - @rinci/utils@1.0.0
  - @rinci/ui@1.0.0

## 14.1.1

### Patch Changes

- cf862c5: Publish via npm trusted publishing (OIDC).

## 14.1.0

### Minor Changes

- auto release from 973b08e..375271f

## 14.0.0

### Patch Changes

- Updated dependencies
  - @almach/ui@3.9.0

## 13.0.0

### Patch Changes

- Updated dependencies
- Updated dependencies [adc0386]
  - @almach/ui@3.8.0

## 12.0.0

### Patch Changes

- Updated dependencies
- Updated dependencies [5f81d5f]
  - @almach/ui@3.7.0

## 11.0.0

### Patch Changes

- Updated dependencies
- Updated dependencies [a3a97f9]
  - @almach/ui@3.6.0

## 10.0.0

### Patch Changes

- Updated dependencies
  - @almach/ui@3.5.0

## 9.0.0

### Patch Changes

- Updated dependencies
- Updated dependencies [24e325c]
  - @almach/ui@3.4.0

## 8.0.0

### Patch Changes

- Updated dependencies
  - @almach/ui@3.3.0

## 7.0.0

### Patch Changes

- Updated dependencies
  - @almach/ui@3.2.0

## 6.0.0

### Patch Changes

- Updated dependencies
  - @almach/ui@3.1.0

## 3.0.0

### Patch Changes

- Updated dependencies
  - @almach/ui@2.2.0

## 2.1.0

### Patch Changes

- Updated dependencies
- Updated dependencies [c8f1bff]
  - @almach/ui@2.1.0

## 2.0.0

### Major Changes

- Release v2 — UI standardization, docs overhaul, and aligned package versions.

### Patch Changes

- Updated dependencies
  - @almach/ui@2.0.0
  - @almach/utils@2.0.0

## 1.0.1

### Patch Changes

- 0204918: Republish @almach/forms at 1.0.1 — npm permanently reserves unpublished 1.0.0.

## 1.0.0

### Patch Changes

- Updated dependencies
- Updated dependencies [edfb7ad]
  - @almach/ui@1.0.0

## 0.3.2

### Patch Changes

- auto release from 3bdd0ae..2962da4
- Updated dependencies
  - @almach/ui@0.3.14
  - @almach/utils@0.0.4

## 0.3.1

### Patch Changes

- auto release from f95fcf0..66d87f9
- Updated dependencies
  - @almach/ui@0.3.13
  - @almach/utils@0.0.3

## 0.3.0

### Patch Changes

- Updated dependencies
  - @almach/ui@0.3.0

## 2.0.0

### Patch Changes

- Updated dependencies
  - @almach/ui@0.2.0

## 1.0.0

### Patch Changes

- Updated dependencies
  - @almach/ui@0.1.0

## 0.0.2

### Patch Changes

- auto release from dcdaaf0..8e847f7
- Updated dependencies
  - @almach/ui@0.0.2
  - @almach/utils@0.0.2

## 0.0.1

### Patch Changes

- Reset release baseline to 0.0.1.
