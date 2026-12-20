import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Container, Table, Button, Alert, Spinner } from 'react-bootstrap'
import {
  getTitleBookmarks,
  getPersonBookmarks,
  removeTitleBookmark,
  removePersonBookmark
} from '../api/bookmarksApi'

function BookmarkList({ userId, type }) {
  const [items, setItems] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [refresh, setRefresh] = useState(0)

  const isTitle = type === 'titles'

  useEffect(() => {
    let active = true

    const request = isTitle
      ? getTitleBookmarks(userId, page)
      : getPersonBookmarks(userId, page)

    request
      .then(data => {
        if (active) {
          if (page > Math.max(1, data.totalPages)) {
            setPage(Math.max(1, data.totalPages))
            return
          }

          setItems(data.items)
          setTotalPages(data.totalPages)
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
  }, [userId, isTitle, page, refresh])

  async function handleRemove(id) {
    setLoading(true)
    setError('')

    try {
      if (isTitle) {
        await removeTitleBookmark(userId, id)
      } else {
        await removePersonBookmark(userId, id)
      }

      setRefresh(value => value + 1)
    } catch (error) {
      setError(error.message)
      setLoading(false)
    }
  }

  function changePage(nextPage) {
    setLoading(true)
    setError('')
    setPage(nextPage)
  }

  return (
    <section className="mb-5">
      <h3>
        {isTitle ? 'Bookmarked Titles' : 'Bookmarked Persons'}
      </h3>

      {loading && <Spinner animation="border" role="status" />}

      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && !error && items.length === 0 && (
        <p>No bookmarks found.</p>
      )}

      {!loading && !error && items.length > 0 && (
        <>
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>{isTitle ? 'Title' : 'Name'}</th>
                <th>{isTitle ? 'Year' : 'Birth year'}</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {items.map(item => {
                const id = isTitle ? item.tconst : item.nconst

                return (
                  <tr key={id}>
                    <td>
                      <Link to={`/${type}/${id}`}>
                        {isTitle
                          ? item.primaryTitle
                          : item.primaryName}
                      </Link>
                    </td>

                    <td>
                      {(isTitle
                        ? item.startYear
                        : item.birthYear) ?? 'Unknown'}
                    </td>

                    <td>
                      <Button
                        variant="outline-danger"
                        size="sm"
                        onClick={() => handleRemove(id)}
                      >
                        Remove
                      </Button>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </Table>

          <div className="d-flex justify-content-between align-items-center">
            <Button
              disabled={page <= 1}
              onClick={() => changePage(page - 1)}
            >
              Previous
            </Button>

            <span>Page {page} of {totalPages}</span>

            <Button
              disabled={page >= totalPages}
              onClick={() => changePage(page + 1)}
            >
              Next
            </Button>
          </div>
        </>
      )}
    </section>
  )
}

export default function BookmarksPage() {
  const user = JSON.parse(sessionStorage.getItem('user'))
  const userId = user?.userId

  return (
    <Container className="py-4">
      <h1 className="mb-4">My Bookmarks</h1>

      {!userId ? (
        <Alert variant="warning">
          Please <Link to="/login">login</Link> to view your bookmarks.
        </Alert>
      ) : (
        <>
          <BookmarkList userId={userId} type="titles" />
          <BookmarkList userId={userId} type="persons" />
        </>
      )}
    </Container>
  )
}