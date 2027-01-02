import { beforeAll, describe, expect, it, vi } from 'vitest'
import { render, screen, waitFor, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router-dom'
import { QueryProvider, installMocks } from '@servd/api'
import { ToastProvider } from '@servd/ui'
import { TablesScreen } from './tables-screen'

// The flow tests open/close overlays several times against mock latency (150–400ms per request).
vi.setConfig({ testTimeout: 30000 })

function renderScreen() {
  return render(
    <QueryProvider>
      <ToastProvider>
        <MemoryRouter initialEntries={['/owner/tables']}>
          <TablesScreen />
        </MemoryRouter>
      </ToastProvider>
    </QueryProvider>,
  )
}

beforeAll(async () => {
  await installMocks()
})

describe('TablesScreen (mock mode)', () => {
  it('lists the seeded tables with areas and status', async () => {
    renderScreen()
    expect(await screen.findByRole('heading', { name: /Tables/ })).toBeInTheDocument()
    // Table labels come from the fixtures (tbl_01.. → "Table 1" etc).
    expect(await screen.findByText('Table 1')).toBeInTheDocument()
    expect(screen.getByText('Takeaway counter')).toBeInTheDocument()
  })

  it('filters tables by the search box', async () => {
    renderScreen()
    await screen.findByText('Table 1')
    await userEvent.type(screen.getByRole('textbox', { name: /Search tables/ }), 'takeaway')
    // Search runs on the server (debounced), so the list narrows once the query settles.
    expect(await screen.findByText('Takeaway counter')).toBeInTheDocument()
    await waitFor(() => expect(screen.queryByText('Table 1')).not.toBeInTheDocument())
  })

  it('pages server-side: 10 per page with a total, and "Select all N" spans every page', async () => {
    renderScreen()
    expect(await screen.findByText('Showing 1–10 of 19 tables')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Page 2' })).toBeInTheDocument()
    // Tick the header checkbox → the banner offers every table matching, not just this page.
    await userEvent.click(screen.getAllByRole('checkbox')[0] as HTMLElement)
    await userEvent.click(await screen.findByRole('button', { name: 'Select all 19 tables' }))
    expect(await screen.findByText('All 19 tables are selected.')).toBeInTheDocument()
    expect(screen.getByLabelText('19 selected')).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Page 2' }))
    expect(await screen.findByText('Showing 11–19 of 19 tables')).toBeInTheDocument()
  })

  it('opens the New table sheet at step 1', async () => {
    renderScreen()
    await userEvent.click(screen.getByRole('button', { name: /New table/ }))
    expect(await screen.findByRole('textbox', { name: /Table name/ })).toBeInTheDocument()
    expect(screen.getByText(/Step 1 of 3 · Where is this table\?/)).toBeInTheDocument()
  })
})

const SLOW = { timeout: 5000 }

describe('New table — the 3-step flow (note-2 #42)', () => {
  it('requires a name, walks the three steps, creates the table and shows its QR', async () => {
    renderScreen()
    await screen.findByText('Table 1')
    await userEvent.click(screen.getByRole('button', { name: /New table/ }))
    const sheet = await screen.findByRole('dialog', { name: 'New table' })

    // Step 1 — Continue without a name is blocked with an inline error.
    await userEvent.click(within(sheet).getByRole('button', { name: 'Continue' }))
    expect(await within(sheet).findByText(/Give the table a name/)).toBeInTheDocument()
    expect(within(sheet).getByText(/Step 1 of 3/)).toBeInTheDocument()

    await userEvent.type(within(sheet).getByRole('textbox', { name: /Table name/ }), 'Table 8')
    await userEvent.click(within(sheet).getByRole('button', { name: 'Continue' }))

    // Step 2 — recap, menu groups, and the two ordering switches.
    expect(await within(sheet).findByText(/Step 2 of 3 · How guests order from it/)).toBeInTheDocument()
    expect(within(sheet).getByText('T8')).toBeInTheDocument()
    expect(within(sheet).getByText('Menu groups on this table')).toBeInTheDocument()
    expect(within(sheet).getByRole('switch', { name: 'Accept orders from this table' })).toBeChecked()
    expect(within(sheet).getByRole('switch', { name: /Ask for guest details/ })).not.toBeChecked()
    await userEvent.click(within(sheet).getByRole('button', { name: 'Continue' }))

    // Step 3 — style the code: colour, logo, frame, then create.
    expect(await within(sheet).findByText(/Step 3 of 3 · Style the code guests scan/)).toBeInTheDocument()
    expect(within(sheet).getByRole('radio', { name: 'Card' })).toBeChecked()
    await userEvent.click(within(sheet).getByRole('radio', { name: 'Sticker' }))
    expect(within(sheet).getByRole('radio', { name: 'Sticker' })).toBeChecked()
    await userEvent.click(within(sheet).getByRole('button', { name: /Create table & QR/ }))

    // Success: the QR panel titled "Table created", with the new table's name and the share actions.
    const done = await screen.findByRole('dialog', { name: 'Table created' }, SLOW)
    expect(await within(done).findByText('Table 8 is ready', {}, SLOW)).toBeInTheDocument()
    expect(within(done).getByRole('button', { name: /Download PNG/ })).toBeInTheDocument()
    expect(within(done).getByRole('button', { name: /Print/ })).toBeInTheDocument()
    expect(within(done).getByRole('button', { name: /Copy link/ })).toBeInTheDocument()
    expect(within(done).getByRole('button', { name: /Add another table/ })).toBeInTheDocument()

    await userEvent.click(within(done).getByRole('button', { name: 'Done' }))
    expect(await screen.findByText('Table 8', {}, SLOW)).toBeInTheDocument() // now in the list
  })

  it('Back keeps what you typed; Edit on the recap returns to step 1', async () => {
    renderScreen()
    await userEvent.click(screen.getByRole('button', { name: /New table/ }))
    const sheet = await screen.findByRole('dialog', { name: 'New table' })
    await userEvent.type(within(sheet).getByRole('textbox', { name: /Table name/ }), 'Patio 2')
    await userEvent.click(within(sheet).getByRole('button', { name: 'Continue' }))
    await userEvent.click(await within(sheet).findByRole('button', { name: 'Edit' }))
    expect(await within(sheet).findByText(/Step 1 of 3/)).toBeInTheDocument()
    expect(within(sheet).getByRole('textbox', { name: /Table name/ })).toHaveValue('Patio 2')
  })
})

describe('Table details modal (note-2 #42)', () => {
  it('opens on a row click with the details + QR designer, and the table switcher lists tables', async () => {
    renderScreen()
    await userEvent.click(await screen.findByText('Table 2'))
    const modal = await screen.findByRole('dialog', { name: /Table 2 — table details/ }, SLOW)
    expect(await within(modal).findByText('Tables & QR', {}, SLOW)).toBeInTheDocument()
    expect(within(modal).getByText('Changes saved')).toBeInTheDocument()
    expect(await within(modal).findByRole('textbox', { name: 'Table link' }, SLOW)).toBeInTheDocument()
    expect(within(modal).getByRole('switch', { name: 'Accept orders from this table' })).toBeChecked()
    expect(within(modal).getByRole('combobox', { name: 'Table' })).toBeInTheDocument()
    expect(within(modal).getByRole('button', { name: /Download PNG/ })).toBeInTheDocument()
  })

  it('checks a typed table link against the server (reserved / available)', async () => {
    renderScreen()
    await userEvent.click(await screen.findByText('Table 3'))
    const modal = await screen.findByRole('dialog', { name: /Table 3 — table details/ }, SLOW)
    const slug = await within(modal).findByRole('textbox', { name: 'Table link' }, SLOW)
    await userEvent.type(slug, 'owner')
    expect(await within(modal).findAllByText('That link is reserved', {}, SLOW)).not.toHaveLength(0)
    await userEvent.clear(slug)
    await userEvent.type(slug, 'my-cool-table-3')
    await waitFor(() => expect(within(modal).getByText('That link is available')).toBeInTheDocument(), SLOW)
  })

  it('autosaves a note and it is still there when the table is reopened', async () => {
    renderScreen()
    await userEvent.click(await screen.findByText('Table 2'))
    let modal = await screen.findByRole('dialog', { name: /Table 2 — table details/ }, SLOW)
    const note = await within(modal).findByRole('textbox', { name: /Note for staff/ }, SLOW)
    await userEvent.type(note, 'Quiet corner by the fan')
    await userEvent.click(within(modal).getByRole('button', { name: 'Close' })) // close flushes the pending save
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument(), SLOW)

    await userEvent.click(await screen.findByText('Table 2'))
    modal = await screen.findByRole('dialog', { name: /Table 2 — table details/ }, SLOW)
    await waitFor(
      () => expect(within(modal).getByRole('textbox', { name: /Note for staff/ })).toHaveValue('Quiet corner by the fan'),
      SLOW,
    )
  })
})

describe('View QR (note-2 #42)', () => {
  it('opens the QR panel titled with the table name', async () => {
    renderScreen()
    await screen.findByText('Table 1')
    const viewButtons = await screen.findAllByRole('button', { name: 'View QR' })
    await userEvent.click(viewButtons[0] as HTMLElement)
    const sheet = await screen.findByRole('dialog', { name: 'Table 1' }, SLOW)
    expect(await within(sheet).findByRole('img', { name: /QR code for Table 1/ }, SLOW)).toBeInTheDocument()
    expect(within(sheet).getByRole('button', { name: /Done/ })).toBeInTheDocument()
  })
})
