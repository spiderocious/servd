---
name: AuthTopBar
kind: component
status: stable
audience: [guest, owner]
figma: TBD
since: 0.1.0
props:
  - { name: logo, type: ReactNode, default: undefined }
  - { name: onContactSupport, type: "() => void", default: undefined }
  - { name: onLoginOrSignup, type: "() => void", default: undefined }
  - { name: loginLabel, type: string, default: "Log in" }
states: [default]
depends_on: []
tokens:
  - --color-panel-bg
  - --color-page-bg
  - --color-border-subtle
  - --color-border-strong
  - --color-brand-primary
  - --color-text-primary
  - --color-text-muted
---

## What it is

The top bar on the auth / onboarding screens: a brand mark at the left, a "Need help? Contact support"
link (md+ only), and a Log in / Sign up pill at the right. Responsive padding + a 72px desktop height.

## When to use / not use

- **Use** at the top of the auth/onboarding flow screens (login, sign-up, verify, plan-select,
  checkout). Pass `className="sticky top-0 z-10"` to pin it, as the screens do.

## Props

| Prop | Type | Default | Notes |
|---|---|---|---|
| `logo` | `ReactNode` | — | Brand mark; defaults to a display-font "Servd" text wordmark. |
| `onContactSupport` | `() => void` | — | The support link (hidden below md). |
| `onLoginOrSignup` | `() => void` | — | The right-hand pill. |
| `loginLabel` | `string` | `Log in` | Pill label (screens use "Sign up" / "Get help" too). |

## States

`default`.

## Examples

```tsx
import { AuthTopBar } from '@servd/ui'

// login-screen.tsx
<AuthTopBar loginLabel="Sign up" onLoginOrSignup={goSignUp}
            className="sticky top-0 z-10 px-[16px] md:px-[78px]" />
// pass the brand image:
<AuthTopBar logo={<img src={wordmark} alt="Servd" className="h-[20.578px] w-auto" />} />
```

**Asset note:** the old component bundled a wordmark asset. `@servd/ui` stays asset-free, so the mark
is a `logo` ReactNode slot (text "Servd" by default); the app passes its real logo image. Call sites:
`login-screen.tsx`, `sign-up-screen.tsx`, `enter-code-screen.tsx`, `plan-select-screen.tsx`,
`checkout-screen.tsx`.

## Do / Don't

- ✅ pass the real logo via `logo` in the app; pin with `sticky` via `className`.
- ❌ don't bundle a logo asset into `@servd/ui`.
