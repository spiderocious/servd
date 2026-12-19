import { useQuery } from '@tanstack/react-query'
import { apiClient } from '@servd/api'
import { EP_ADMIN } from '../../../api/endpoints'
import type { CodeView } from '../../../api/types'

export const codeKeys = {
  list: () => ['admin', 'codes'] as const,
  detail: (code: string) => ['admin', 'codes', code] as const,
}

/** The full SV-… code registry. Static-ish → a long stale window. */
export function useCodes() {
  return useQuery({
    queryKey: codeKeys.list(),
    queryFn: () => apiClient.get<CodeView[]>(EP_ADMIN.CODES),
    staleTime: 10 * 60 * 1000,
  })
}

/** Trace a single code by its identity. */
export function useCode(code: string | undefined) {
  return useQuery({
    queryKey: codeKeys.detail(code ?? ''),
    queryFn: () => apiClient.get<CodeView>(EP_ADMIN.CODE(code!)),
    enabled: Boolean(code),
    staleTime: 10 * 60 * 1000,
  })
}
