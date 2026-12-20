import { apiGet, apiPut, apiDelete } from './apiClient'

export function getUser(userId) {
  return apiGet(`/api/users/${userId}`)
}

export function updateUser(userId, data) {
  return apiPut(`/api/users/${userId}`, data)
}

export function deleteUser(userId) {
  return apiDelete(`/api/users/${userId}`)
}