import { beforeAll, describe, expect, it } from 'vitest'
import { render, screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { QueryProvider, installMocks } from '@servd/api'
import { ToastProvider } from '@servd/ui'
import { ThemeProvider } from '../../app/theme/theme-provider'
import { RoleEditorScreen } from './role-editor-screen'
import { RoleDetailScreen } from './role-detail-screen'

function renderAt(path: string) {
  return render(
    <QueryProvider>
      <ThemeProvider>
        <ToastProvider>
          <MemoryRouter initialEntries={[path]}>
            <Routes>
              <Route path="/owner/settings/roles/new" element={<RoleEditorScreen />} />
              <Route path="/owner/settings/roles/:roleId/edit" element={<RoleEditorScreen />} />
              <Route path="/owner/settings/roles/:roleId" element={<RoleDetailScreen />} />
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

const kitchen = () => screen.getByRole('switch', { name: /Kitchen screen/ })
const waiter = () => screen.getByRole('switch', { name: /Waiter app/ })

describe('Role apps (A-02)', () => {
  it('a new custom role starts with both staff apps on', async () => {
    renderAt('/owner/settings/roles/new')
    await screen.findByText('Role details')
    expect(kitchen()).toBeChecked()
    expect(waiter()).toBeChecked()
  })

  it('turning off the last app blocks saving with an inline error', async () => {
    const user = userEvent.setup()
    renderAt('/owner/settings/roles/new')
    await user.type(await screen.findByLabelText('Role name'), 'Expo')
    await user.click(kitchen())
    await user.click(waiter())
    expect(kitchen()).not.toBeChecked()
    expect(waiter()).not.toBeChecked()
    await user.click(screen.getByRole('button', { name: 'Create role' }))
    expect(await screen.findByRole('alert')).toHaveTextContent(/Pick at least one app/)
    // Still on the editor — nothing was created.
    expect(screen.getByRole('button', { name: 'Create role' })).toBeInTheDocument()
  })

  it('creates a role that can open only the kitchen, and the role page shows it', async () => {
    const user = userEvent.setup()
    renderAt('/owner/settings/roles/new')
    await user.type(await screen.findByLabelText('Role name'), 'Pass runner')
    await user.click(waiter())
    expect(kitchen()).toBeChecked()
    expect(waiter()).not.toBeChecked()
    await user.click(screen.getByRole('button', { name: 'Create role' }))
    // Lands on the new role's page, which lists its apps.
    expect(await screen.findByRole('heading', { name: 'Pass runner' })).toBeInTheDocument()
    const apps = screen.getByText('Apps').parentElement as HTMLElement
    expect(within(apps).getByText('Kitchen only')).toBeInTheDocument()
  })

  it('built-in roles show their apps read-only; Manager can open both', async () => {
    renderAt('/owner/settings/roles/role_manager/edit')
    await screen.findByText('Built-in roles are view-only — create a custom role to change permissions.')
    expect(kitchen()).toBeChecked()
    expect(waiter()).toBeChecked()
    expect(kitchen()).toBeDisabled()
    expect(waiter()).toBeDisabled()
  })

  it('the Kitchen preset opens only the kitchen, the Waiter preset only the waiter', async () => {
    const { unmount } = renderAt('/owner/settings/roles/role_kitchen/edit')
    await screen.findByText('Built-in roles are view-only — create a custom role to change permissions.')
    expect(kitchen()).toBeChecked()
    expect(waiter()).not.toBeChecked()
    unmount()
    renderAt('/owner/settings/roles/role_waiter/edit')
    await screen.findByText('Built-in roles are view-only — create a custom role to change permissions.')
    expect(kitchen()).not.toBeChecked()
    expect(waiter()).toBeChecked()
  })

  it('editing a custom role can change which apps it opens', async () => {
    const user = userEvent.setup()
    renderAt('/owner/settings/roles/role_supervisor_custom/edit')
    await screen.findByText('Role details')
    expect(kitchen()).toBeChecked()
    await user.click(kitchen())
    await user.click(screen.getByRole('button', { name: 'Save changes' }))
    expect(await screen.findByRole('heading', { name: 'Supervisor' })).toBeInTheDocument()
    const apps = screen.getByText('Apps').parentElement as HTMLElement
    expect(within(apps).getByText('Waiter only')).toBeInTheDocument()
  })

  it('the owner role is shown as the owner app, not a staff app', async () => {
    renderAt('/owner/settings/roles/role_owner')
    await screen.findByRole('heading', { name: 'Owner' })
    const apps = screen.getByText('Apps').parentElement as HTMLElement
    expect(within(apps).getByText('Owner app')).toBeInTheDocument()
  })
})
