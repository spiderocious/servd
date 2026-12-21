---
name: SplitButton
kind: primitive
status: stable
audience: [owner]
figma: dsroCp3uKgv0ksHAbiB2en#2184:14270
since: 0.8.0
props:
  - { name: children, type: "ReactNode" }
  - { name: onClick, type: "() => void" }
  - { name: leftIcon, type: "ReactNode" }
  - { name: toggleLabel, type: "string" }
  - { name: items, type: "MenuItem[]" }
  - { name: menuLabel, type: "string" }
  - { name: disabled, type: "boolean", default: "false" }
  - { name: fullWidth, type: "boolean", default: "false" }
  - { name: className, type: "string" }
states: [default, open, disabled]
depends_on: [Menu]
tokens:
  - --color-brand-primary
  - --color-brand-primary-hover
---

## What it is
A primary pill with two hit areas: the main action and a small toggle (separated by a hairline) that opens
a `Menu` to change the variant of that action — "Download PNG | PNG ⌄".

## When to use / not use
- Use for one primary action that comes in a few variants the user may switch (file formats).
- Don't use for a plain overflow menu (`DropdownButton`) or when there is no default action.

## Props
`children` (action label), `onClick`, `leftIcon`, `toggleLabel` (current choice), `items` (the choices),
`menuLabel`, `disabled`, `fullWidth`.

## States
default, open (caret rotated), disabled.

## Examples
```tsx
<SplitButton toggleLabel="PNG" onClick={download} items={[{label:'PNG',onSelect:()=>setFmt('png')}]}>Download PNG</SplitButton>
```

## Do / Don't
- ✅ Keep the toggle text to the choice itself ("PNG").
- ❌ Don't make the main half open the menu — that is the toggle's job.
