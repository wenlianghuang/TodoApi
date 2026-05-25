const IS_LOGGED_IN_KEY = 'isLoggedIn'
const USERNAME_KEY = 'username'

export function isLoggedIn(): boolean {
  return sessionStorage.getItem(IS_LOGGED_IN_KEY) === 'true'
}

export function getUsername(): string | null {
  return sessionStorage.getItem(USERNAME_KEY)
}

export function setAuth(username: string): void {
  sessionStorage.setItem(IS_LOGGED_IN_KEY, 'true')
  sessionStorage.setItem(USERNAME_KEY, username)
}

export function clearAuth(): void {
  sessionStorage.removeItem(IS_LOGGED_IN_KEY)
  sessionStorage.removeItem(USERNAME_KEY)
}
