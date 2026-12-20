import { apiGet, apiDelete } from './apiClient'

export function getSearchHistory(userId, page = 1, pageSize = 10) {
  return apiGet(
    `/api/users/${userId}/search-history?page=${page}&pageSize=${pageSize}`
  )
}

export function deleteSearchHistory(userId, searchId) {
  return apiDelete(
    `/api/users/${userId}/search-history/${searchId}`
  )
}

export function clearSearchHistory(userId) {
  return apiDelete(
    `/api/users/${userId}/search-history`
  )
}