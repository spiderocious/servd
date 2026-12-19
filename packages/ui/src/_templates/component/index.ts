// TEMPLATE — copy this folder to packages/ui/src/{primitives,components}/<kebab-name>/
// and rename. The index is the ONLY public surface of the component.
//
// For a compound family, export a namespace instead:
//   import { Root } from './root'
//   import { Cell } from './cell'
//   export const Table = Object.assign(Root, { Cell })
//   export type { TableProps } from './root'

export { Component } from './component'
export type { ComponentProps } from './component'
