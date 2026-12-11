# Framework adapters

Rinci UI ships one adapter package per framework. They all style themselves
from `@rinci-labs/styles`, so a Button looks the same everywhere.

| Package              | Framework | Behaviour layer       |
| -------------------- | --------- | --------------------- |
| `@rinci-labs/ui`     | React     | React Aria Components |
| `@rinci-labs/solid`  | SolidJS   | `@ark-ui/solid`       |
| `@rinci-labs/vue`    | Vue 3     | `@ark-ui/vue`         |
| `@rinci-labs/svelte` | Svelte 5  | `@ark-ui/svelte`      |

`@rinci-labs/ui` predates the adapters and has the full component set. The
Ark-based adapters cover the core set below and grow from there.

## Rules for an adapter

1. No class strings of its own. Every class comes from a recipe exported by
   `@rinci-labs/styles` (`packages/styles/src/recipes.ts`). If a recipe is
   missing, add it there, not in the adapter.
2. Merge the caller's class last with `cn` from `@rinci-labs/styles`.
3. Pass every other prop or attribute through to the underlying element or
   Ark part.
4. Flat named exports with the same names in every adapter (table below).
   No default exports.
5. Plain elements (Button, Badge, Card, ...) are written directly. Stateful
   components wrap the matching Ark UI parts and do not reimplement behaviour.
6. Variant props (`variant`, `size`, `orientation`) use the names and values
   of the recipe's `cva` variants.

## Core set

| Component   | Exports                                                                                       | Built on        |
| ----------- | --------------------------------------------------------------------------------------------- | --------------- |
| Button      | `Button`                                                                                      | `<button>`      |
| Badge       | `Badge`                                                                                       | `<span>`        |
| Card        | `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`             | `<div>`         |
| Input       | `Input`                                                                                       | `<input>`       |
| Textarea    | `Textarea`                                                                                    | `<textarea>`    |
| Label       | `Label`                                                                                       | `<label>`       |
| Separator   | `Separator`                                                                                   | `<div>`         |
| Skeleton    | `Skeleton`                                                                                    | `<div>`         |
| Alert       | `Alert`, `AlertTitle`, `AlertDescription`                                                     | `<div>`         |
| Avatar      | `Avatar`, `AvatarImage`, `AvatarFallback`                                                     | Ark Avatar      |
| Checkbox    | `Checkbox` (root + control + check icon + optional label from children)                       | Ark Checkbox    |
| Switch      | `Switch` (root + control + thumb + optional label from children)                              | Ark Switch      |
| RadioGroup  | `RadioGroup`, `RadioGroupItem` (item + control + text from children)                          | Ark RadioGroup  |
| Tabs        | `Tabs`, `TabsList`, `TabsTrigger`, `TabsContent`                                              | Ark Tabs        |
| Accordion   | `Accordion`, `AccordionItem`, `AccordionTrigger`, `AccordionContent`                          | Ark Accordion   |
| Collapsible | `Collapsible`, `CollapsibleTrigger`, `CollapsibleContent`                                     | Ark Collapsible |
| Dialog      | `Dialog`, `DialogTrigger`, `DialogContent`, `DialogTitle`, `DialogDescription`, `DialogClose` | Ark Dialog      |
| Popover     | `Popover`, `PopoverTrigger`, `PopoverContent`, `PopoverTitle`, `PopoverDescription`           | Ark Popover     |
| Tooltip     | `Tooltip`, `TooltipTrigger`, `TooltipContent`                                                 | Ark Tooltip     |
| Progress    | `Progress` (root + track + range)                                                             | Ark Progress    |

Notes:

- `DialogContent` renders the portal, backdrop and positioner itself, plus a
  close button in the corner. `PopoverContent` and `TooltipContent` render
  their own portal and positioner.
- `TabsList` takes `variant` (`pill` or `underline`) and shares it with its
  triggers, so the caller sets it once.
- Icons (check mark, chevron, close) are inline SVG. Adapters do not depend
  on an icon package.
- `DialogTrigger`, `DialogClose`, `PopoverTrigger` and `TooltipTrigger` carry
  no class of their own. Compose them with a `Button` through Ark's `asChild`.
- Tailwind must scan `@rinci-labs/styles/dist`: the class strings live there,
  not in the adapter's own output.

## Status

Typechecked and built, with server-render smoke tests for Solid and Vue. Not
yet exercised in a browser: overlay positioning, focus handling and animations
still need a pass in a real app for each framework.
