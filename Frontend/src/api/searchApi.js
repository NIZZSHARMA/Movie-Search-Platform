import { apiGet } from './apiClient'

export function searchTitles(query, page = 1, pageSize = 10) {
  return apiGet(
    `/api/search/titles?query=${encodeURIComponent(query)}&page=${page}&pageSize=${pageSize}`
  )
}

export function searchPersons(query, page = 1, pageSize = 10) {
  return apiGet(
    `/api/search/persons?query=${encodeURIComponent(query)}&page=${page}&pageSize=${pageSize}`
  )
}