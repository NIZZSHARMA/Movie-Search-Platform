import { apiGet } from './apiClient'

export function getTitles(page = 1, pageSize = 10) {
  return apiGet(`/api/titles?page=${page}&pageSize=${pageSize}`)
}

export function getTitleById(tconst) {
  return apiGet(`/api/titles/${tconst}`)
}

export function getTitleCredits(tconst, page = 1, pageSize = 10) {
  return apiGet(`/api/titles/${tconst}/credits?page=${page}&pageSize=${pageSize}`)
}
export function getPopularActors(tconst) {
  return apiGet(`/api/titles/${tconst}/popular-actors`)
}

export function getSimilarTitles(tconst, limit = 10) {
  return apiGet(`/api/titles/${tconst}/similar?limit=${limit}`)
}