import { ContactSupportDialog } from './contact-support-dialog'
import type { StoryModule } from '../../_preview/story-types'

const submit = async () => ({ ref: 'SV-2481' })
const upload = async (f: File) => `https://example.com/${f.name}`

const story: StoryModule = {
  name: 'ContactSupportDialog',
  states: [
    {
      label: 'With attachments + details',
      render: () => (
        <ContactSupportDialog
          open
          onClose={() => undefined}
          onSubmit={submit}
          onUpload={upload}
          defaultName="Tolu Bakare"
          defaultContact="0803 555 0192"
          contextLine="Error 404 · getservd.io/menu/peppersoup-t04 · Chrome on Android · 7:52 PM"
        />
      ),
    },
    { label: 'Signed out (no attachments)', render: () => <ContactSupportDialog open onClose={() => undefined} onSubmit={submit} /> },
  ],
}

export default story
