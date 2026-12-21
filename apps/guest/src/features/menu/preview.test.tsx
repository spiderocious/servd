import { beforeAll, describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { QueryProvider, installMocks } from '@servd/api'
import { ToastProvider } from '@servd/ui'
import { PreviewScreen } from './preview-screen'

function renderPreview(token: string) {
  return render(
    <QueryProvider>
      <ToastProvider>
        <MemoryRouter initialEntries={[`/preview/${token}`]}>
          <Routes>
            <Route path="/preview/:token" element={<PreviewScreen />} />
          </Routes>
        </MemoryRouter>
      </ToastProvider>
    </QueryProvider>,
  )
}

beforeAll(async () => {
  await installMocks()
})

describe('PreviewScreen (owner → guest preview)', () => {
  it('shows every menu with its schedule-aware status, and is clearly a preview', async () => {
    const user = userEvent.setup()
    renderPreview('mock-preview')

    // header: restaurant + the Preview badge; the all-menus link gets a switcher
    expect(await screen.findByText('Jollof Palace')).toBeInTheDocument()
    expect(screen.getByText('Preview')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Lunch menu' })).toBeInTheDocument()

    // first menu is live now
    expect(screen.getByText('Live now')).toBeInTheDocument()
    expect(screen.getByText(/can’t order from it/i)).toBeInTheDocument()

    // off-schedule menu explains WHEN it shows (label derived from its schedule)
    await user.click(screen.getByRole('button', { name: 'Weekend brunch' }))
    expect(screen.getByText('Outside schedule')).toBeInTheDocument()
    expect(screen.getByText(/only shows Sat and Sun · 9am to 2pm|only shows Sun and Sat · 9am to 2pm/i)).toBeInTheDocument()

    // draft menu is viewable but flagged as unpublished
    await user.click(screen.getByRole('button', { name: 'AI-Snap import' }))
    expect(screen.getByText('Draft')).toBeInTheDocument()
    expect(screen.getByText(/Not published yet/i)).toBeInTheDocument()
  })

  it('can never be ordered from: no cart, no call-waiter, and the item sheet is read-only', async () => {
    const user = userEvent.setup()
    renderPreview('mock-preview')
    await screen.findByText('Jollof Palace')

    expect(screen.queryByText(/call (a )?waiter/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/view order|checkout/i)).not.toBeInTheDocument()

    await user.click(screen.getByText('Beef suya'))
    const sheet = await screen.findByText(/Preview only — ordering is turned off/i)
    expect(sheet).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: /add to cart/i })).not.toBeInTheDocument()
    // variations are still shown with prices so the owner can check them
    expect(within(document.body).getByText('Large')).toBeInTheDocument()
  })

  it('a one-menu link has no menu switcher', async () => {
    renderPreview('mock-preview-mg_snap_0003')
    expect(await screen.findByText('Jollof Palace')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Lunch menu' })).not.toBeInTheDocument()
    expect(screen.getByText('Draft')).toBeInTheDocument()
  })
})
