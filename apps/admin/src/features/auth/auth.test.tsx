import { beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { QueryProvider, tokenStore } from '@servd/api'
import { ToastProvider } from '@servd/ui'
import { AdminAuthProvider } from '../../app/admin-auth'
import { LoginScreen } from './login-screen'
import { VerifyScreen } from './verify-screen'
import { setupMocks } from '../../test/render'

beforeAll(async () => {
  await setupMocks()
})
beforeEach(() => {
  localStorage.clear()
  tokenStore.clearAdmin()
})

function renderAuthFlow() {
  return render(
    <QueryProvider>
      <AdminAuthProvider>
        <ToastProvider>
          <MemoryRouter initialEntries={['/admin/login']}>
            <Routes>
              <Route path="/admin/login" element={<LoginScreen />} />
              <Route path="/admin/verify" element={<VerifyScreen />} />
              <Route path="/admin/dashboard" element={<div>Dashboard landed</div>} />
            </Routes>
          </MemoryRouter>
        </ToastProvider>
      </AdminAuthProvider>
    </QueryProvider>,
  )
}

describe('Admin · auth flow (mock mode)', () => {
  it('login starts the OTP and advances to the verify screen carrying the email', async () => {
    renderAuthFlow()
    await userEvent.type(screen.getByLabelText('Work email'), 'ops@servd.africa')
    await userEvent.click(screen.getByRole('button', { name: 'Send code' }))

    // The verify screen renders once the OTP start resolves, showing the email it was sent to.
    expect(await screen.findByText('Enter your code')).toBeInTheDocument()
    expect(screen.getByText('ops@servd.africa')).toBeInTheDocument()
  })

  it('verifying a 6-digit code stores the admin token and lands on the dashboard', async () => {
    renderAuthFlow()
    await userEvent.type(screen.getByLabelText('Work email'), 'ops@servd.africa')
    await userEvent.click(screen.getByRole('button', { name: 'Send code' }))
    await screen.findByText('Enter your code')

    // OtpInput fills the whole code on paste; focus the first digit box and paste.
    const boxes = screen.getAllByRole('textbox')
    boxes[0]!.focus()
    await userEvent.paste('000000')

    expect(await screen.findByText('Dashboard landed')).toBeInTheDocument()
    expect(tokenStore.getAdminToken()).toBeTruthy()
  })
})
