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

export function searchStructured(
  title,
  plot,
  character,
  personName,
  page = 1,
  pageSize = 10
) {
  return apiGet(
    `/api/search/structured?title=${encodeURIComponent(title)}&plot=${encodeURIComponent(plot)}&character=${encodeURIComponent(character)}&personName=${encodeURIComponent(personName)}&page=${page}&pageSize=${pageSize}`
  )
}

export function searchExactMatch(query, page = 1, pageSize = 10) {
  return apiGet(
    `/api/search/exact-match?query=${encodeURIComponent(query)}&page=${page}&pageSize=${pageSize}`
  )
}

export function searchBestMatch(query, page = 1, pageSize = 10) {
  return apiGet(
    `/api/search/best-match?query=${encodeURIComponent(query)}&page=${page}&pageSize=${pageSize}`
  )
}
export function searchWordToWords(query, limit = 10) {
  return apiGet(
    `/api/search/word-to-words?query=${encodeURIComponent(query)}&limit=${limit}`
  )
}