---
name: ChipButton
kind: component
status: stable
audience: [owner, partner, admin]
since: 0.1.0
figma: "6329:117970"
props:
  - { name: tone, type: "'default' | 'danger'", default: "default" }
  - { name: leftIcon, type: ReactNode, default: undefined }
  - { name: children, type: ReactNode, default: undefined }
  - { name: disabled, type: boolean, default: false }
  - { name: onClick, type: "(e) => void", default: undefined }
states: [default, danger, hover, disabled]
tokens:
  - --color-kbd-bg
  - --color-text-primary
  - --color-text-danger
  - --color-action-secondary-hover
  - --color-border-focus
---

# ChipButton

The compact **kbd-bg pill** action from the Servd page header (Figma "Servd/Page/Button" — e.g. the
Customer detail "Copy number" / "Delete customer" chips, `6329:117970`).

- Fill: `bg-kbd-bg` (#efefed), `rounded-pill`, `px-[12px] py-[8px]`, no border.
- Type: Geist Medium `14px` / `leading-20`.
- Tone: `default` → `text` (dark); `danger` → `text-danger` (red, for destructive chips).
- `leftIcon` is optional (the Figma page chips are text-only).

Lower-emphasis than `Button` — it reads as an inline control beside a subline, not a primary action.
Per the design-system shared-vs-separate rule, it is its own component rather than a 5th `Button`
variant, since the chip is a distinct affordance with its own tone model.

## Usage

```tsx
<Row gap={2}>
  <ChipButton onClick={copyNumber}>Copy number</ChipButton>
  <ChipButton tone="danger" onClick={askDelete}>Delete customer</ChipButton>
</Row>
```
