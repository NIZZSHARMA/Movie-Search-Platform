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