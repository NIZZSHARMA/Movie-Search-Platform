import { useState, useEffect } from 'react'
import { Form, Button, Alert, Spinner } from 'react-bootstrap'
import {
  getUserRating,
  setUserRating,
  removeUserRating
} from '../api/ratingsApi'

export default function UserRating({ userId, tconst }) {
  const [rating, setRating] = useState('')
  const [savedRating, setSavedRating] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    getUserRating(userId, tconst)
      .then(data => {
        if (active) {
          setRating(String(data.rating))
          setSavedRating(data.rating)
        }
      })
      .catch(error => {
        if (active && error.message !== 'Request failed: 404') {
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
  }, [userId, tconst])

  async function handleSave(event) {
    event.preventDefault()
    setLoading(true)
    setError('')

    try {
      const data = await setUserRating(
        userId,
        tconst,
        Number(rating)
      )

      setSavedRating(data.rating)
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  async function handleRemove() {
    setLoading(true)
    setError('')

    try {
      await removeUserRating(userId, tconst)
      setRating('')
      setSavedRating(null)
    } catch (error) {
      setError(error.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <section className="my-4">
      <h4>Your Rating</h4>

      {error && <Alert variant="danger">{error}</Alert>}

      <p>
        {savedRating !== null
          ? `Your saved rating: ${savedRating}/10`
          : 'You have not rated this title yet.'}
      </p>

      <Form onSubmit={handleSave}>
        <Form.Select
          value={rating}
          onChange={event => setRating(event.target.value)}
          disabled={loading}
          required
          className="mb-3"
          aria-label="Your rating"
        >
          <option value="">Select rating</option>

          {Array.from({ length: 10 }, (_, index) => (
            <option key={index + 1} value={index + 1}>
              {index + 1}/10
            </option>
          ))}
        </Form.Select>

        <Button
          type="submit"
          disabled={loading || !rating}
          className="me-2"
        >
          {savedRating !== null ? 'Update Rating' : 'Save Rating'}
        </Button>

        {savedRating !== null && (
          <Button
            type="button"
            variant="outline-danger"
            onClick={handleRemove}
            disabled={loading}
          >
            Remove Rating
          </Button>
        )}

        {loading && (
          <Spinner
            animation="border"
            size="sm"
            role="status"
            className="ms-2"
          />
        )}
      </Form>
    </section>
  )
}