
export const API_URL = (
  import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000'
).replace(/\/+$/, '')

export interface HealthResponse {
  status: string
  service: string
  version: string
  timestamp: string
}

export async function getBackendHealth(
  signal?: AbortSignal
): Promise<HealthResponse> {
  const response = await fetch(`${API_URL}/api/v1/health`, {
    signal,
  })

  if (!response.ok) {
    throw new Error(`API request failed: ${response.status}`)
  }

  return response.json()
}
