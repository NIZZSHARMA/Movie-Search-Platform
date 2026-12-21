import { useState, useEffect } from 'react'
import { Table, Alert, Spinner } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { getPopularActors } from '../api/titlesApi'

export default function PopularActors({ tconst }) {
  const [actors, setActors] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    getPopularActors(tconst)
      .then(data => {
        if (active) {
          setActors(data)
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
  }, [tconst])

  return (
    <section className="mt-4">
      <h2>Popular Actors</h2>

      {loading && <Spinner animation="border" role="status" />}

      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && !error && actors.length === 0 && (
        <p>No actors found.</p>
      )}

      {!loading && !error && actors.length > 0 && (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Actor</th>
              <th>Weighted Rating</th>
              <th>Total Votes</th>
              <th>Rated Titles</th>
            </tr>
          </thead>

          <tbody>
            {actors.map(actor => (
              <tr key={actor.nconst}>
                <td>
                  <Link to={`/persons/${actor.nconst}`}>
                    {actor.primaryName}
                  </Link>
                </td>
                <td>
                  {actor.weightedRating?.toFixed(2) ?? 'N/A'}
                </td>
                <td>
                  {actor.totalVotes?.toLocaleString() ?? 'N/A'}
                </td>
                <td>{actor.ratedTitleCount ?? 'N/A'}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </section>
  )
}