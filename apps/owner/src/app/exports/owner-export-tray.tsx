import { useExportJobs } from '@servd/api'
import { ExportTray } from '@servd/ui'

/** The floating export tray, fed from the app-level export jobs. Mounted once in the owner shell. */
export function OwnerExportTray() {
  const { jobs, download, cancel, dismiss, clearFinished } = useExportJobs()
  return (
    <ExportTray
      items={jobs.flatMap((j) =>
        j.status === 'cancelled'
          ? []
          : [{ id: j.id, title: j.title, status: j.status, requestedAt: j.requestedAt, stage: j.stage, progress: j.progress }],
      )}
      onDownload={(id) => {
        const job = jobs.find((j) => j.id === id)
        if (job) download(job)
      }}
      onDismiss={dismiss}
      onCancel={cancel}
      onClearFinished={clearFinished}
    />
  )
}
