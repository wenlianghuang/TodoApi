import { API_BASE_URL } from './config'
import axios from 'axios'
export interface AuthRequest {
  username: string
  password: string
}

export interface AuthResponse {
  success: boolean
  message: string
}
/*
async function postAuth(
  path: string,
  credentials: AuthRequest,
): Promise<{ ok: boolean; data: AuthResponse }> {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(credentials),
  })

  const data = (await response.json()) as AuthResponse
  return { ok: response.ok, data }
}
*/
async function postAuth(
  path: string,
  credentials: AuthRequest,
): Promise<{ ok: boolean; data: AuthResponse }> {
  const response = await axios.post<AuthResponse>(
    `${API_BASE_URL}${path}`,
    credentials,
    {
      headers: { 'Content-Type': 'application/json' },
      validateStatus: () => true, // 任何狀態都不要自動 throw
    },
  )

  const ok = response.status >= 200 && response.status < 300 // 等同 fetch 的 response.ok
  return { ok, data: response.data }
}
export function login(credentials: AuthRequest) {
  return postAuth('/api/auth/login', credentials)
}



export function register(credentials: AuthRequest) {
  return postAuth('/api/auth/register', credentials)
}

export function resetPassword(credentials: AuthRequest) {
  return postAuth('/api/reset-password', credentials)
}
