import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Container, Table, Button, Alert, Spinner } from 'react-bootstrap'
import { getSearchHistory,deleteSearchHistory,clearSearchHistory} from '../api/searchHistoryApi'

function formatQuery(queryText) {
  try {
    const query = JSON.parse(queryText)

    if (query?.search_type === 'structured') {
      const fields = []

      if (query.title) fields.push(`Title: ${query.title}`)
      if (query.plot) fields.push(`Plot: ${query.plot}`)
      if (query.character) fields.push(`Character: ${query.character}`)
      if (query.person_name) fields.push(`Person: ${query.person_name}`)

      return `Structured Search: ${fields.join(', ')}`
    }

   if (query?.search_type === 'name') {
  return `Person Search: ${query.query}`
}

if (query?.search_type === 'exact-match') {
  return `Exact Match: ${query.query}`
}

if (query?.search_type === 'best-match') {
  return `Best Match: ${query.query}`
}

if (query?.search_type === 'word-to-words') {
  return `Word-to-Words: ${query.query}`
}
    return queryText
  } catch {
    return queryText
  }
}

export default function SearchHistoryPage() {
  const user = JSON.parse(sessionStorage.getItem('user'))
  const userId = user?.userId

  const [history, setHistory] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [refresh, setRefresh] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (!userId) return

    let active = true

    getSearchHistory(userId, page)
      .then(data => {
        if (active) {
          setHistory(data.items)
          setTotalPages(data.totalPages)
          setError('')
        }
      })
      .catch(error => {
        if (active) {
          setError(error.message)
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [userId, page, refresh])

  async function handleDelete(searchId) {
    setDeleting(true)
    setError('')

    try {
      await deleteSearchHistory(userId, searchId)

      setLoading(true)

      if (history.length === 1 && page > 1) {
        setPage(page - 1)
      } else {
        setRefresh(previous => previous + 1)
      }
    } catch (error) {
      setError(error.message)
    } finally {
      setDeleting(false)
    }
  }

  async function handleClear() {
    if (!window.confirm('Are you sure you want to clear all search history?')) {
      return
    }

    setDeleting(true)
    setError('')

    try {
      await clearSearchHistory(userId)

      setLoading(true)
      setPage(1)
      setRefresh(previous => previous + 1)
    } catch (error) {
      setError(error.message)
    } finally {
      setDeleting(false)
    }
  }

  function changePage(pageNumber) {
    setLoading(true)
    setPage(pageNumber)
  }

  return (
    <Container className="py-4">
      <h1 className="mb-4">Search History</h1>

      {!userId ? (
        <Alert variant="warning">
          Please <Link to="/login">login</Link> to view your search history.
        </Alert>
      ) : (
        <>
          {error && <Alert variant="danger">{error}</Alert>}

          {loading && <Spinner animation="border" role="status" />}

          {!loading && history.length === 0 && !error && (
            <p>No search history found.</p>
          )}

          {!loading && history.length > 0 && (
            <>
              <Button
                variant="outline-danger"
                className="mb-3"
                onClick={handleClear}
                disabled={deleting}
              >
                Clear All History
              </Button>

              <Table striped bordered hover responsive>
                <thead>
                  <tr>
                    <th>Search Query</th>
                    <th>Searched At</th>
                    <th>Action</th>
                  </tr>
                </thead>

                <tbody>
                  {history.map(item => (
                    <tr key={item.searchId}>
                      <td>{formatQuery(item.queryText)}</td>
                      <td>
                        {new Date(item.performedAt).toLocaleString()}
                      </td>
                      <td>
                        <Button
                          variant="outline-danger"
                          size="sm"
                          disabled={deleting}
                          onClick={() => handleDelete(item.searchId)}
                        >
                          Delete
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </Table>

              <div className="d-flex justify-content-between align-items-center">
                <Button
                  disabled={page <= 1 || deleting}
                  onClick={() => changePage(page - 1)}
                >
                  Previous
                </Button>

                <span>Page {page} of {totalPages}</span>

                <Button
                  disabled={page >= totalPages || deleting}
                  onClick={() => changePage(page + 1)}
                >
                  Next
                </Button>
              </div>
            </>
          )}
        </>
      )}
    </Container>
  )
}