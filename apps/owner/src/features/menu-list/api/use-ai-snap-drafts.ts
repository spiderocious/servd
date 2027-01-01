import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { apiClient, EP } from '@servd/api'
import { useCan } from '@servd/cosmos'

/** An unfinished AI-Snap photo session (a draft job): the pages are saved; nothing has been read yet. */
export interface AiSnapDraft {
  id: string
  status: string
  menuName?: string
  pages: Array<{ ref: string }>
  createdAt: string
  expiresAt?: string
}

const draftsKey = ['owner', 'aisnap', 'drafts'] as const

/** The owner's unfinished photo sessions, for the "Resume" banner on the Menus list. */
export function useAiSnapDrafts() {
  // Only ask when the person may list AI-Snap jobs: otherwise the Menus screen fired a 403 on every visit.
  const canList = useCan('aisnap.jobs.list')
  return useQuery({
    enabled: canList,
    queryKey: draftsKey,
    queryFn: async () => (await apiClient.get<AiSnapDraft[]>(EP.OWNER_AISNAP_JOBS))?.filter((j) => j.status === 'draft' && j.pages.length > 0) ?? [],
    staleTime: 15 * 1000,
  })
}

export function useDiscardAiSnapDraft() {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (id: string) => apiClient.delete(EP.OWNER_AISNAP_DRAFT(id)),
    onSuccess: () => qc.invalidateQueries({ queryKey: draftsKey }),
  })
}
