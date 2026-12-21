import { useState, useEffect } from 'react'
import { Table, Alert, Spinner } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { getSimilarTitles } from '../api/titlesApi'

export default function SimilarTitles({ tconst }) {
  const [titles, setTitles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    getSimilarTitles(tconst)
      .then(data => {
        if (active) {
          setTitles(data)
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
      <h2>Similar Titles by Genre</h2>

      {loading && <Spinner animation="border" role="status" />}

      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && !error && titles.length === 0 && (
        <p>No similar titles found.</p>
      )}

      {!loading && !error && titles.length > 0 && (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Title</th>
              <th>Shared Genres</th>
              <th>Similarity Score</th>
            </tr>
          </thead>

          <tbody>
            {titles.map(title => (
              <tr key={title.tconst}>
                <td>
                  <Link to={`/titles/${title.tconst}`}>
                    {title.primaryTitle}
                  </Link>
                </td>
                <td>{title.sharedGenreCount}</td>
                <td>{title.similarityScore.toFixed(2)}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </section>
  )
}