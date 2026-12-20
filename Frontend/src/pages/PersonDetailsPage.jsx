import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Container, Button, Alert, Spinner } from 'react-bootstrap'
import { getPersonById } from '../api/personsApi'
import Filmography from '../components/Filmography'

export default function PersonDetailsPage() {
  const { nconst } = useParams()
  const [person, setPerson] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    getPersonById(nconst)
      .then(data => {
        if (active) {
          setPerson(data)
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
  }, [nconst])

  return (
    <Container className="py-4">
      <Button as={Link} to="/" variant="secondary" className="mb-4">
        Back to Titles
      </Button>

      {loading && <Spinner animation="border" role="status" />}

      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && !error && person && (
        <div>
          <h1>{person.primaryName}</h1>

          <p>
            <strong>Birth year:</strong> {person.birthYear ?? 'Unknown'}
          </p>

          <p>
            <strong>Death year:</strong> {person.deathYear ?? 'N/A'}
          </p>
        </div>
      )}
      {!loading && !error && person && (
      <Filmography key={nconst} nconst={nconst} />
    )}
    </Container>
  )
}