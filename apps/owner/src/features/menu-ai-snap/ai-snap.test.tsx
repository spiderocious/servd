import { beforeAll, describe, expect, it } from 'vitest'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom'
import { QueryProvider, installMocks } from '@servd/api'
import { ToastProvider } from '@servd/ui'
import { AiSnapPhotosScreen } from './screens/photos-screen'
import { AiSnapProcessingScreen } from './screens/processing-screen'
import { ResumeAiSnap } from '../menu-list/widgets/resume-ai-snap'

beforeAll(async () => {
  await installMocks()
})

function Where() {
  const { pathname, search } = useLocation()
  return <p data-testid="where">{pathname + search}</p>
}

function renderPhotos(path = '/owner/menu/ai-snap') {
  return render(
    <QueryProvider>
      <ToastProvider>
        <MemoryRouter initialEntries={[path]}>
          <Routes>
            <Route path="/owner/menu/ai-snap" element={<><AiSnapPhotosScreen /><Where /></>} />
            <Route path="/owner/menu/ai-snap/processing" element={<><AiSnapProcessingScreen /><Where /></>} />
            <Route path="/owner/menu" element={<><ResumeAiSnap /><Where /></>} />
          </Routes>
        </MemoryRouter>
      </ToastProvider>
    </QueryProvider>,
  )
}

const png = (name: string) => new File([new Uint8Array([137, 80, 78, 71])], name, { type: 'image/png' })

describe('AI-Snap photos (desktop, mock mode) — draft sessions', () => {
  it('saves each photo to a draft as it is added (the draft id lands in the URL) and reads it', async () => {
    const user = userEvent.setup()
    renderPhotos()
    const input = document.querySelector('input[type=file]') as HTMLInputElement
    await user.upload(input, [png('page-one.png'), png('page-two.png')])

    // Uploaded as added: a draft is created, so its id is in the URL, and both tiles settle.
    await waitFor(() => expect(screen.getByTestId('where').textContent).toMatch(/\?draft=aisnap_draft_/), { timeout: 4000 })
    await waitFor(() => expect(screen.getByRole('button', { name: /Read 2 photos/ })).toBeEnabled(), { timeout: 5000 })
    expect(screen.getAllByText(/Looks (good|blurry)/).length).toBeGreaterThan(0)

    await user.click(screen.getByRole('button', { name: /Read 2 photos/ }))
    await waitFor(() => expect(screen.getByTestId('where').textContent).toMatch(/\/processing/), { timeout: 4000 })
  })

  it('resumes a saved draft from its URL with the pages in place, and the Menus list offers Resume', async () => {
    const user = userEvent.setup()
    // Create a draft the way the screen does (one photo), then leave without reading.
    const first = renderPhotos()
    await user.upload(document.querySelector('input[type=file]') as HTMLInputElement, [png('keep.png')])
    await waitFor(() => expect(screen.getByTestId('where').textContent).toMatch(/\?draft=/), { timeout: 4000 })
    const draftUrl = screen.getByTestId('where').textContent ?? ''
    // Wait until the page is SAVED on the draft (its verdict shows), not just displayed.
    await screen.findByText(/Looks (good|blurry)/, {}, { timeout: 5000 })
    first.unmount()

    // The Menus list shows the unfinished set.
    const menus = renderPhotos('/owner/menu')
    expect(await screen.findByText(/Unfinished photos/, {}, { timeout: 4000 })).toBeInTheDocument()
    menus.unmount()

    // Reopening the draft URL restores the page.
    renderPhotos(draftUrl)
    expect(await screen.findByText('Page 1', {}, { timeout: 4000 })).toBeInTheDocument()
    expect(within(document.body).getByRole('button', { name: /Read 1 photo/ })).toBeInTheDocument()
  })
})
