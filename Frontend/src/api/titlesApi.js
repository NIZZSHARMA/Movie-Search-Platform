import { apiGet } from './apiClient'

export function getTitles(page = 1, pageSize = 10) {
  return apiGet(`/api/titles?page=${page}&pageSize=${pageSize}`)
}