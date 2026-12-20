import { apiGet, apiPut, apiDelete } from './apiClient'

export function getUserRatings(userId, page = 1, pageSize = 10) {
  return apiGet(
    `/api/users/${userId}/ratings?page=${page}&pageSize=${pageSize}`
  )
}

export function getUserRating(userId, tconst) {
  return apiGet(
    `/api/users/${userId}/ratings/${tconst}`
  )
}

export function setUserRating(userId, tconst, rating) {
  return apiPut(
    `/api/users/${userId}/ratings/${tconst}`,
    { rating }
  )
}

export function removeUserRating(userId, tconst) {
  return apiDelete(
    `/api/users/${userId}/ratings/${tconst}`
  )
}