import { useNavigate } from 'react-router-dom'
import { ROUTES } from '@servd/core'
import { ActionBanner, Button, Row, Stack, useToast } from '@servd/ui'
import { Camera } from '@icons'
import { useAiSnapDrafts, useDiscardAiSnapDraft } from '../api/use-ai-snap-drafts'

/**
 * "Pick up where you left off" — one banner per unfinished AI-Snap photo session (C-05). The pages are already saved on
 * the server, so Resume reopens the photos step with them in place; Discard deletes the draft. Drafts expire on their
 * own after 7 days.
 */
export function ResumeAiSnap() {
  const navigate = useNavigate()
  const { toast } = useToast()
  const draftsQ = useAiSnapDrafts()
  const discard = useDiscardAiSnapDraft()
  const drafts = draftsQ.data ?? []
  if (drafts.length === 0) return null

  return (
    <Stack gap={3}>
      {drafts.map((d) => {
        const name = d.menuName || 'your menu'
        const n = d.pages.length
        return (
          <ActionBanner
            key={d.id}
            icon={<Camera size={18} />}
            title={`Unfinished photos for ${name}`}
            description={`${n} ${n === 1 ? 'page' : 'pages'} saved. Pick up where you left off.`}
            action={
              <Row gap={2}>
                <Button
                  variant="ghost"
                  loading={discard.isPending && discard.variables === d.id}
                  onClick={() => discard.mutate(d.id, { onError: () => toast('Could not discard that draft.', 'error') })}
                >
                  Discard
                </Button>
                <Button variant="primary" onClick={() => navigate(`${ROUTES.OWNER.MENU_AI_SNAP.absPath}?draft=${d.id}`, { state: { menuName: d.menuName } })}>
                  Resume
                </Button>
              </Row>
            }
          />
        )
      })}
    </Stack>
  )
}
