// Custom ESLint rule: ban Tailwind utility strings in screen files.
//
// Scope (set by eslint.config.mjs): apps/*/src/features/**.
// A screen's JSX must be @servd/ui components + layout primitives + data/state — never raw
// Tailwind. There is NO allow-list: flex/grid/gap included. Layout comes from the @servd/ui
// layout primitives (<Flex>/<Grid>/<Stack>/…), which take token-only props.
//
// What's flagged: a `className` (or `class`) JSX attribute whose value is, or contains, a string
// literal that looks like a Tailwind utility. A `className` that is purely a prop passthrough
// (an identifier / member expression, no string) is allowed.
//
// Heuristic for "looks like Tailwind": a whitespace-separated token matching common utility
// shapes — a known prefix, a bracketed arbitrary value (`bg-[...]`), a variant (`hover:`),
// or a bare layout/spacing/color utility. Kept deliberately broad; the target is zero, so a
// false positive just means "move this into a component", which is the rule's whole point.

const UTILITY_PREFIXES = [
  'bg', 'text', 'border', 'rounded', 'shadow', 'ring', 'outline',
  'p', 'px', 'py', 'pt', 'pr', 'pb', 'pl', 'm', 'mx', 'my', 'mt', 'mr', 'mb', 'ml',
  'w', 'h', 'min', 'max', 'size', 'gap', 'space',
  'flex', 'grid', 'col', 'row', 'items', 'justify', 'content', 'self', 'place', 'order',
  'inline', 'block', 'hidden', 'table', 'absolute', 'relative', 'fixed', 'sticky', 'static',
  'top', 'bottom', 'left', 'right', 'inset', 'z',
  'font', 'leading', 'tracking', 'uppercase', 'lowercase', 'capitalize', 'truncate', 'whitespace',
  'opacity', 'transition', 'duration', 'ease', 'animate', 'transform', 'translate', 'scale', 'rotate',
  'cursor', 'pointer', 'select', 'overflow', 'object', 'aspect', 'divide', 'backdrop', 'blur',
]

const VARIANT_RE = /^(hover|focus|focus-visible|active|disabled|group-hover|peer|first|last|odd|even|dark|sm|md|lg|xl|2xl|aria|data|motion-safe|motion-reduce)[:-]/

function looksLikeTailwind(value) {
  if (typeof value !== 'string') return false
  const tokens = value.split(/\s+/).filter(Boolean)
  for (const t of tokens) {
    // Arbitrary value syntax, e.g. bg-[var(--x)] or gap-[16px].
    if (/-\[.+\]/.test(t)) return true
    // Variant-prefixed, e.g. hover:bg-... / md:grid-cols-2.
    if (VARIANT_RE.test(t)) return true
    const base = t.replace(VARIANT_RE, '')
    const prefix = base.split('-')[0]
    if (UTILITY_PREFIXES.includes(prefix)) return true
  }
  return false
}

// Walk an attribute value node, collecting any string literals it contains (direct,
// in a template literal, in a conditional, in a cn(...) call, in an array).
function collectStrings(node, out) {
  if (!node) return
  switch (node.type) {
    case 'Literal':
      if (typeof node.value === 'string') out.push(node.value)
      break
    case 'TemplateLiteral':
      for (const q of node.quasis) out.push(q.value.cooked ?? '')
      for (const e of node.expressions) collectStrings(e, out)
      break
    case 'JSXExpressionContainer':
      collectStrings(node.expression, out)
      break
    case 'ConditionalExpression':
      collectStrings(node.consequent, out)
      collectStrings(node.alternate, out)
      break
    case 'LogicalExpression':
    case 'BinaryExpression':
      collectStrings(node.left, out)
      collectStrings(node.right, out)
      break
    case 'ArrayExpression':
      for (const el of node.elements) collectStrings(el, out)
      break
    case 'CallExpression': // cn('...', cond && '...')
      for (const a of node.arguments) collectStrings(a, out)
      break
    default:
      break
  }
}

export const noTailwindInScreens = {
  meta: {
    type: 'problem',
    docs: {
      description:
        'Screens must not use raw Tailwind. Compose @servd/ui components and layout primitives instead.',
    },
    schema: [],
    messages: {
      noTailwind:
        'Raw Tailwind in a screen is not allowed. Move this styling into a @servd/ui component, or use a layout primitive (<Flex>/<Grid>/<Stack>/<Box>). Found: "{{snippet}}".',
    },
  },
  create(context) {
    return {
      JSXAttribute(node) {
        const name = node.name && node.name.name
        if (name !== 'className' && name !== 'class') return
        const strings = []
        collectStrings(node.value, strings)
        for (const s of strings) {
          if (looksLikeTailwind(s)) {
            context.report({
              node,
              messageId: 'noTailwind',
              data: { snippet: s.length > 40 ? s.slice(0, 40) + '…' : s },
            })
            break
          }
        }
      },
    }
  },
}
