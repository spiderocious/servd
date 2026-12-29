import { useEffect } from 'react'
import { sseClient } from '@servd/api'
import { useToast } from '@servd/ui'

/**
 * A-04: when every waiter on shift has passed a guest call (or nobody is on shift), the backend emits
 * `call.call.unattended` to the business. The owner/manager is the last line of defence, so surface it
 * as a toast wherever they are in the console.
 */
export function useUnattendedCallAlert(branchId: string | null | undefined) {
  const { toast } = useToast()
  useEffect(() => {
    if (!branchId) return
    return sseClient.subscribe('call.call.unattended', () => {
      toast('A guest call has no waiter available. Every waiter on shift passed it — please step in.', 'info')
    })
  }, [branchId, toast])
}
