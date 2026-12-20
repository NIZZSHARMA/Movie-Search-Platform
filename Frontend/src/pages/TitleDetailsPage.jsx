import CastCrew from '../components/CastCrew'
import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Container, Row, Col, Button, Alert, Spinner } from 'react-bootstrap'
import { getTitleById } from '../api/titlesApi'

export default function TitleDetailsPage() {
  const { tconst } = useParams()
  const [title, setTitle] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    getTitleById(tconst)
      .then(data => {
        if (active) {
          setTitle(data)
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
    <Container className="py-4">
      <Button as={Link} to="/" variant="secondary" className="mb-4">
        Back to Titles
      </Button>

      {loading && <Spinner animation="border" role="status" />}

      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && !error && title && (
        <Row>
          <Col md={4}>
            {title.poster && title.poster !== 'N/A' ? (
              <img
                src={title.poster}
                alt={title.primaryTitle}
                className="img-fluid rounded"
              />
            ) : (
              <p>Poster not available</p>
            )}
          </Col>

          <Col md={8}>
            <h1>{title.primaryTitle}</h1>

            <p><strong>Original title:</strong> {title.originalTitle}</p>
            <p><strong>Type:</strong> {title.titleType}</p>
            <p><strong>Start year:</strong> {title.startYear ?? 'Unknown'}</p>
            <p><strong>End year:</strong> {title.endYear ?? 'N/A'}</p>
            <p><strong>Runtime:</strong> {title.runtimeMinutes ?? 'Unknown'} minutes</p>
            <p><strong>Genres:</strong> {title.genres?.join(', ') || 'Unknown'}</p>
            <p><strong>IMDb rating:</strong> {title.averageRating ?? 'Not rated'} / 10</p>
            <p><strong>Votes:</strong> {title.numVotes ?? 'N/A'}</p>

            <h4>Plot</h4>
            <p>{title.plot || 'Plot not available'}</p>
          </Col>
        </Row>
      )}
      {!loading && !error && title && (
     <CastCrew key={tconst} tconst={tconst} />
    )}
    </Container>
  )
}