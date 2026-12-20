import { apiPost } from './apiClient'

export function login(username, password) {
  return apiPost('/api/auth/login', {
    username,
    password
  })
}

export function register(username, email, password) {
  return apiPost('/api/users', {
    username,
    email,
    password
  })
}