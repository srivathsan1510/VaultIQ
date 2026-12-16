
import { useEffect, useState } from 'react'
import { getBackendHealth } from '../services/api'

export type BackendStatus = 'checking' | 'online' | 'offline'

export function useBackendStatus() {
  const [status, setStatus] =
    useState<BackendStatus>('checking')

  useEffect(() => {
    let active = true
    let timer: ReturnType<typeof setTimeout>
    let controller: AbortController | undefined

    async function check() {
      controller = new AbortController()

      const timeout = setTimeout(
        () => controller?.abort(),
        5000
      )

      try {
        const data = await getBackendHealth(controller.signal)

        if (active) {
          setStatus(
            data.status === 'healthy' ? 'online' : 'offline'
          )
        }
      } catch {
        if (active) {
          setStatus('offline')
        }
      } finally {
        clearTimeout(timeout)

        if (active) {
          timer = setTimeout(check, 30000)
        }
      }
    }

    void check()

    return () => {
      active = false
      clearTimeout(timer)
      controller?.abort()
    }
  }, [])

  return status
}
