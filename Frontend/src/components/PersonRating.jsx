import { useState, useEffect } from 'react'
import { Alert, Spinner } from 'react-bootstrap'
import { getPersonRating } from '../api/personsApi'

export default function PersonRating({ nconst }) {
  const [rating, setRating] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    getPersonRating(nconst)
      .then(data => {
        if (active) {
          setRating(data)
        }
      })
      .catch(error => {
        if (active) {
          if (error.message !== 'Request failed: 404') {
            setError(error.message)
          }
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
  }, [nconst])

  if (loading) {
    return <Spinner animation="border" size="sm" role="status" />
  }

  if (error) {
    return <Alert variant="danger">{error}</Alert>
  }

  if (!rating) {
    return <p><strong>Weighted Rating:</strong> Not rated</p>
  }

  return (
    <div className="mb-3">
      <p>
        <strong>Weighted Rating:</strong>{' '}
        {rating.weightedRating.toFixed(2)}/10
      </p>
      <p>
        <strong>Total Votes:</strong>{' '}
        {rating.totalVotes.toLocaleString()}
      </p>
      <p>
        <strong>Rated Titles:</strong>{' '}
        {rating.ratedTitleCount}
      </p>
    </div>
  )
}