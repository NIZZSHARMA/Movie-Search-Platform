import { apiGet, apiPut, apiDelete } from './apiClient'

export function getTitleBookmarks(userId, page = 1, pageSize = 10) {
  return apiGet(
    `/api/users/${userId}/bookmarks/titles?page=${page}&pageSize=${pageSize}`
  )
}

export function getTitleBookmark(userId, tconst) {
  return apiGet(
    `/api/users/${userId}/bookmarks/titles/${tconst}`
  )
}

export function addTitleBookmark(userId, tconst) {
  return apiPut(
    `/api/users/${userId}/bookmarks/titles/${tconst}`
  )
}

export function removeTitleBookmark(userId, tconst) {
  return apiDelete(
    `/api/users/${userId}/bookmarks/titles/${tconst}`
  )
}
export function getPersonBookmarks(userId, page = 1, pageSize = 10) {
  return apiGet(
    `/api/users/${userId}/bookmarks/persons?page=${page}&pageSize=${pageSize}`
  )
}

export function getPersonBookmark(userId, nconst) {
  return apiGet(
    `/api/users/${userId}/bookmarks/persons/${nconst}`
  )
}

export function addPersonBookmark(userId, nconst) {
  return apiPut(
    `/api/users/${userId}/bookmarks/persons/${nconst}`
  )
}

export function removePersonBookmark(userId, nconst) {
  return apiDelete(
    `/api/users/${userId}/bookmarks/persons/${nconst}`
  )
}