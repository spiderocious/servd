import type { ReactNode } from 'react'
import { ExportJobsProvider } from '@servd/api'
import type { ExportEvent } from '@servd/api'
import { useToast } from '@servd/ui'

/** Mounts the shared export-jobs tracker and turns its lifecycle events into toasts. */
export function OwnerExportJobs({ children }: Readonly<{ children: ReactNode }>) {
  const { toast } = useToast()
  function onEvent(e: ExportEvent) {
    if (e.type === 'ready') toast(`${e.job.title} is ready to download`, 'success')
    else if (e.type === 'failed') toast(`Couldn't generate ${e.job.title}. Please try again`, 'error')
    else if (e.type === 'cancel-failed') toast(`Couldn't cancel ${e.title} on the server — it may still finish`, 'error')
    else toast(`Couldn't start the ${e.title} export. Please try again`, 'error')
  }
  return <ExportJobsProvider onEvent={onEvent}>{children}</ExportJobsProvider>
}
