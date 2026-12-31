import { useEffect } from 'react'
import { sseClient } from '@servd/api'
import { playChime, useToast } from '@servd/ui'

function soundOn(): boolean {
  try {
    return window.localStorage.getItem('servd.owner.sound') !== 'off'
  } catch {
    return false
  }
}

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
      if (soundOn()) playChime('call')
    })
  }, [branchId, toast])
}
