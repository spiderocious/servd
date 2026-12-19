import type { ReactElement, ReactNode } from 'react'
import { render } from '@testing-library/react'
import type { RenderResult } from '@testing-library/react'
import { MemoryRouter, Route, Routes } from 'react-router-dom'
import { QueryProvider, installMocks, tokenStore } from '@servd/api'
import { ToastProvider } from '@servd/ui'
import { AdminAuthProvider } from '../app/admin-auth'
import { installAdminMocks } from '../api/mocks'

/** Install all fixtures (shared + admin) once for the test run. */
export async function setupMocks() {
  await installMocks()
  installAdminMocks()
}

/**
 * Seed a signed-in super-admin token so screens that read `useAdminAuth().can()` (business detail,
 * operators) see every permission. The AdminAuthProvider restores it from localStorage on mount.
 */
export function seedAdminSession() {
  const header = btoa(JSON.stringify({ alg: 'none', typ: 'JWT' })).replace(/=+$/, '')
  const payload = btoa(JSON.stringify({ aud: 'admin' })).replace(/=+$/, '')
  const token = `${header}.${payload}.mock`
  localStorage.setItem('servd.adminToken', token)
  tokenStore.setAdminToken(token)
}

/** Render a screen inside the admin provider stack at a given route. */
export function renderAt(
  ui: ReactElement,
  { path, route }: { path: string; route: string },
): RenderResult {
  return render(
    <QueryProvider>
      <AdminAuthProvider>
        <ToastProvider>
          <MemoryRouter initialEntries={[route]}>
            <Routes>
              <Route path={path} element={ui} />
              <Route path="*" element={<Catch />} />
            </Routes>
          </MemoryRouter>
        </ToastProvider>
      </AdminAuthProvider>
    </QueryProvider>,
  )
}

function Catch(): ReactNode {
  return null
}
