import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Container, Table, Button, Alert, Spinner } from 'react-bootstrap'
import { getUserRatings, removeUserRating } from '../api/ratingsApi'
import { getTitleById } from '../api/titlesApi'

export default function MyRatingsPage() {
  const user = JSON.parse(sessionStorage.getItem('user'))
  const userId = user?.userId

  const [ratings, setRatings] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [loading, setLoading] = useState(Boolean(userId))
  const [error, setError] = useState('')
  const [refresh, setRefresh] = useState(0)

  useEffect(() => {
    if (!userId) return

    let active = true

    async function loadRatings() {
      setLoading(true)
      setError('')

      try {
        const data = await getUserRatings(userId, page)

        const items = await Promise.all(
          data.items.map(async item => {
            const title = await getTitleById(item.tconst)

            return {
              ...item,
              primaryTitle: title.primaryTitle
            }
          })
        )

        if (active) {
          setRatings(items)
          setTotalPages(data.totalPages)
        }
      } catch (error) {
        if (active) {
          setError(error.message)
        }
      } finally {
        if (active) {
          setLoading(false)
        }
      }
    }

    loadRatings()

    return () => {
      active = false
    }
  }, [userId, page, refresh])

  async function handleRemove(tconst) {
    setLoading(true)
    setError('')

    try {
      await removeUserRating(userId, tconst)

      if (ratings.length === 1 && page > 1) {
        setPage(page - 1)
      } else {
        setRefresh(previous => previous + 1)
      }
    } catch (error) {
      setError(error.message)
      setLoading(false)
    }
  }

  return (
    <Container className="py-4">
      <h1 className="mb-4">My Ratings</h1>

      {!userId && (
        <Alert variant="warning">
          Please <Link to="/login">login</Link> to view your ratings.
        </Alert>
      )}

      {loading && <Spinner animation="border" role="status" />}

      {error && <Alert variant="danger">{error}</Alert>}

      {userId && !loading && !error && ratings.length === 0 && (
        <p>No ratings found.</p>
      )}

      {userId && !loading && !error && ratings.length > 0 && (
        <>
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>Title</th>
                <th>Your Rating</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>
              {ratings.map(item => (
                <tr key={item.tconst}>
                  <td>
                    <Link to={`/titles/${item.tconst}`}>
                      {item.primaryTitle}
                    </Link>
                  </td>

                  <td>{item.rating}/10</td>

                  <td>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => handleRemove(item.tconst)}
                    >
                      Remove
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          <div className="d-flex justify-content-between align-items-center">
            <Button
              disabled={page <= 1}
              onClick={() => setPage(page - 1)}
            >
              Previous
            </Button>

            <span>Page {page} of {totalPages}</span>

            <Button
              disabled={page >= totalPages}
              onClick={() => setPage(page + 1)}
            >
              Next
            </Button>
          </div>
        </>
      )}
    </Container>
  )
}