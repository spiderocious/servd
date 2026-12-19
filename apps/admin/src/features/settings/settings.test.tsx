import { beforeAll, describe, expect, it } from 'vitest'
import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ConfigScreen } from './config-screen'
import { ProvidersScreen } from './providers-screen'
import { renderAt, setupMocks } from '../../test/render'

beforeAll(async () => {
  await setupMocks()
})

describe('Admin · ConfigScreen (mock mode)', () => {
  it('renders the flag rows from the config fixture', async () => {
    renderAt(<ConfigScreen />, { path: '/admin/settings/config', route: '/admin/settings/config' })
    expect(await screen.findByText('Guest ordering enabled')).toBeInTheDocument()
    expect(screen.getByText('Platform fee (basis points)')).toBeInTheDocument()
  })
})

describe('Admin · ProvidersScreen (mock mode)', () => {
  it('renders a row per capability and confirms a switch', async () => {
    renderAt(<ProvidersScreen />, {
      path: '/admin/settings/providers',
      route: '/admin/settings/providers',
    })
    expect(await screen.findByText('Card')).toBeInTheDocument()
    // Switch the card provider → a confirm dialog appears (platform-wide, sensitive).
    // ConfirmDialog uses role="alertdialog".
    await userEvent.selectOptions(screen.getByLabelText('card provider'), 'payshiga')
    const dialog = await screen.findByRole('alertdialog')
    expect(within(dialog).getByText(/every business on the platform/)).toBeInTheDocument()
  })
})
