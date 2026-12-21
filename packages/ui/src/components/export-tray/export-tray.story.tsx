import { ExportTray } from './export-tray'
import type { ExportTrayItem } from './export-tray'
import type { StoryModule } from '../../_preview/story-types'

const now = Date.now()
const iso = (minsAgo: number) => new Date(now - minsAgo * 60000).toISOString()

const MIXED: ExportTrayItem[] = [
  { id: '1', title: 'Summary report', status: 'processing', requestedAt: iso(0), stage: 'generating', progress: 70 },
  { id: '2', title: 'Audit log', status: 'ready', requestedAt: iso(12) },
  { id: '3', title: 'Payments report', status: 'failed', requestedAt: iso(90) },
]

const noop = () => {}

const story: StoryModule = {
  name: 'ExportTray',
  states: [
    { label: 'Preparing + ready + failed', render: () => <ExportTray items={MIXED} onDownload={noop} onDismiss={noop} onCancel={noop} onClearFinished={noop} /> },
    { label: 'One ready', render: () => <ExportTray items={[MIXED[1] as ExportTrayItem]} onDownload={noop} onDismiss={noop} onCancel={noop} onClearFinished={noop} /> },
  ],
}

export default story
