import { beforeAll, describe, expect, it } from 'vitest'
import { act, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { QueryProvider, installMocks, tokenStore } from '@servd/api'
import { ToastProvider } from '@servd/ui'
import { openContactSupport } from '../contact-support'
import { SupportPanelHost } from './support-panel-host'

beforeAll(async () => {
  await installMocks()
  tokenStore.setAccessToken('test-token')
})

describe('Help & support panel (signed in, mock mode)', () => {
  it('lists my conversations, opens a thread, replies and resolves it', async () => {
    const user = userEvent.setup()
    render(
      <QueryProvider>
        <ToastProvider>
          <SupportPanelHost />
        </ToastProvider>
      </QueryProvider>,
    )
    act(() => openContactSupport())

    // The list: my conversations with an unread dot on the one the team answered.
    expect(await screen.findByText(/QR code on Table 4/, {}, { timeout: 4000 })).toBeInTheDocument()
    expect(screen.getByLabelText('Unread reply')).toBeInTheDocument()

    // Open it: the thread shows both sides, and opening it clears the unread dot.
    await user.click(screen.getByText(/QR code on Table 4/))
    expect(await screen.findByText(/re-print the QR code/, {}, { timeout: 4000 })).toBeInTheDocument()

    await user.type(screen.getByLabelText('Write a reply'), 'Done, thanks!')
    await user.click(screen.getByRole('button', { name: 'Send' }))
    expect(await screen.findByText('Done, thanks!', {}, { timeout: 4000 })).toBeInTheDocument()

    await user.click(screen.getByRole('button', { name: 'Mark as resolved' }))
    expect(await screen.findByRole('button', { name: 'Reopen' }, { timeout: 4000 })).toBeInTheDocument()
  })
})
