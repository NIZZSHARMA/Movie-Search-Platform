import { apiPost } from './apiClient'

export function login(username, password) {
  return apiPost('/api/auth/login', {
    username,
    password
  })
}