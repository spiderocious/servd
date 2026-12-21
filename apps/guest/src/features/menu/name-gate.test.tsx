import { beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { QueryProvider, installMocks } from '@servd/api'
import { ToastProvider } from '@servd/ui'
import { MenuScreen } from './menu-screen'
import { cleanGuestName, GUEST_NAME_KEY } from '../../data/use-guest-name'
import { ThemeProvider } from '../../app/theme/theme-provider'

function renderMenu(code: string) {
  return render(
    <QueryProvider>
      <ThemeProvider>
        <ToastProvider>
          <MemoryRouter initialEntries={[`/customer/menu/${code}`]}>
            <Routes>
              <Route path="/customer/menu/:code" element={<MenuScreen />} />
            </Routes>
          </MemoryRouter>
        </ToastProvider>
      </ThemeProvider>
    </QueryProvider>,
  )
}

beforeAll(async () => {
  await installMocks()
})
beforeEach(() => {
  window.localStorage.removeItem(GUEST_NAME_KEY)
  // The welcome card (#44) shows first, once per visit; these tests are about the name prompt that follows it.
  for (const code of ['name-required', 'abc123']) window.sessionStorage.setItem(`servd.menu.welcomed.${code}`, '1')
})

const SLOW = { timeout: 5000 }

describe('Guest name gate (table with "ask for the guest\'s name" on)', () => {
  it('asks for a name, rejects a blank one, then saves it to localStorage and lets the guest in', async () => {
    renderMenu('name-required')
    const sheet = await screen.findByRole('dialog', { name: 'What’s your name?' }, SLOW)

    // blank → inline error, nothing stored, still gated
    await userEvent.click(screen.getByRole('button', { name: 'Continue' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('Please enter your name.')
    expect(window.localStorage.getItem(GUEST_NAME_KEY)).toBeNull()
    expect(sheet).toBeInTheDocument()

    await userEvent.type(screen.getByRole('textbox', { name: 'Your name' }), '  Tunde   Bakare ')
    await userEvent.click(screen.getByRole('button', { name: 'Continue' }))

    await waitFor(() => expect(screen.queryByRole('dialog', { name: 'What’s your name?' })).not.toBeInTheDocument())
    expect(window.localStorage.getItem(GUEST_NAME_KEY)).toBe('Tunde Bakare') // cleaned + persisted
  })

  it('cannot be dismissed with Escape or a scrim tap', async () => {
    renderMenu('name-required')
    await screen.findByRole('dialog', { name: 'What’s your name?' }, SLOW)
    await userEvent.keyboard('{Escape}')
    await userEvent.click(document.body)
    expect(screen.getByRole('dialog', { name: 'What’s your name?' })).toBeInTheDocument()
  })

  it('does not ask again once a name is stored (even for another table)', async () => {
    window.localStorage.setItem(GUEST_NAME_KEY, 'Ada')
    renderMenu('name-required')
    await screen.findByText('The Peppersoup Villa', {}, SLOW)
    expect(screen.queryByRole('dialog', { name: 'What’s your name?' })).not.toBeInTheDocument()
  })

  it('never asks on a table that did not turn it on', async () => {
    renderMenu('abc123')
    await screen.findByText('The Peppersoup Villa', {}, SLOW)
    expect(screen.queryByRole('dialog', { name: 'What’s your name?' })).not.toBeInTheDocument()
  })
})

describe('cleanGuestName', () => {
  it('trims, collapses whitespace and caps the length', () => {
    expect(cleanGuestName('  A   B ')).toBe('A B')
    expect(cleanGuestName('x'.repeat(80))).toHaveLength(40)
    expect(cleanGuestName('   ')).toBe('')
  })
})
