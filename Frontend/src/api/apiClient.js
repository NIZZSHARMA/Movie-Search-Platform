function getAuthHeaders() {
  const token = sessionStorage.getItem('accessToken')

  return token
    ? { Authorization: `Bearer ${token}` }
    : {}
}

export async function apiGet(path) {
  const response = await fetch(path, {
    headers: getAuthHeaders()
  })

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`)
  }

  return await response.json()
}

export async function apiPost(path, data) {
  const response = await fetch(path, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders()
    },
    body: JSON.stringify(data)
  })

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`)
  }

  return await response.json()
}
export async function apiPut(path, data) {
  const response = await fetch(path, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      ...getAuthHeaders()
    },
    body: JSON.stringify(data)
  })

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`)
  }

  if (response.status === 204) {
    return null
  }

  return await response.json()
}
export async function apiDelete(path) {
  const response = await fetch(path, {
    method: 'DELETE',
    headers: getAuthHeaders()
  })

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`)
  }
}