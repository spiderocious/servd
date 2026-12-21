import { Link } from 'react-router-dom'

/**
 * The pill link in the auth top bar's trailing slot — "Sign up" on the login screen, "Sign in" on the
 * signup screen (mirrors the old onboarding bar's login/sign-up toggle). A bordered pill styled with
 * tokens; zero Tailwind.
 */
export function HeaderLink({ to, children }: { to: string; children: string }) {
  return (
    <Link
      to={to}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        height: 40,
        paddingInline: 20,
        borderRadius: 9999,
        border: '1px solid var(--color-border-strong)',
        fontSize: 14,
        fontWeight: 500,
        color: 'var(--color-text-primary)',
        textDecoration: 'none',
      }}
    >
      {children}
    </Link>
  )
}
