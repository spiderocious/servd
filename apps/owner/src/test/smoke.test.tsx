import { describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Button } from '@servd/ui'

// Smoke test: proves the Vitest + jsdom + Testing Library + @servd/ui resolution chain works before
// the real screen tests build on it. Deleted once real feature tests exist, or kept as a canary.
describe('test harness smoke', () => {
  it('renders a @servd/ui Button', () => {
    render(<Button variant="primary">Hello</Button>)
    expect(screen.getByRole('button', { name: 'Hello' })).toBeInTheDocument()
  })
})
