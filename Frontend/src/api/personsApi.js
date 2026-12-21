import { apiGet } from './apiClient'

export function getPersons(page = 1, pageSize = 10) {
  return apiGet(`/api/persons?page=${page}&pageSize=${pageSize}`)
}

export function getPersonById(nconst) {
  return apiGet(`/api/persons/${nconst}`)
}
export function getPersonTitles(nconst, page = 1, pageSize = 10) {
  return apiGet(`/api/persons/${nconst}/titles?page=${page}&pageSize=${pageSize}`)
}
export function getCoPlayers(nconst, page = 1, pageSize = 10) {
  return apiGet(
    `/api/persons/${nconst}/coplayers?page=${page}&pageSize=${pageSize}`
  )
}
export function getPersonRating(nconst) {
  return apiGet(`/api/persons/${nconst}/rating`)
}
export function getPersonWords(nconst, limit = 10) {
  return apiGet(`/api/persons/${nconst}/words?limit=${limit}`)
}