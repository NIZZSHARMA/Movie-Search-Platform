import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Container, Row, Col, Card, Button, Alert, Spinner } from 'react-bootstrap'
import { getTitles } from '../api/titlesApi'

export default function TitlesPage() {
  const [titles, setTitles] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    getTitles(page, 10)
      .then(data => {
        if (active) {
          setTitles(data.items)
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
  }, [page])

  function changePage(nextPage) {
    setLoading(true)
    setError(null)
    setPage(nextPage)
  }

  return (
    <Container className="py-4">
      <h1 className="mb-4">Movie Search Platform</h1>

      {loading && <Spinner animation="border" role="status" />}

      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && !error && (
        <>
          <Row xs={1} md={2} lg={3} className="g-3">
            {titles.map(title => (
              <Col key={title.tconst}>
                <Card className="h-100">
                  <Card.Body>
                    <Card.Title>{title.primaryTitle}</Card.Title>
                    <Card.Text>
                      Year: {title.startYear ?? 'Unknown'}
                    </Card.Text>
                    <Card.Text>
                      Type: {title.titleType}
                    </Card.Text>
                    <Button as={Link} to={`/titles/${title.tconst}`}>
                     View Details
                    </Button>
                  </Card.Body>
                </Card>
              </Col>
            ))}
          </Row>

          <div className="d-flex justify-content-between align-items-center mt-4">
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
    </Container>
  )
}