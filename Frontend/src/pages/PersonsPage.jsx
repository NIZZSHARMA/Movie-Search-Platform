import { useState, useEffect } from 'react'
import { Container, Table, Button, Alert, Spinner } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { getPersons } from '../api/personsApi'

export default function PersonsPage() {
  const [persons, setPersons] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    getPersons(page, 10)
      .then(data => {
        if (active) {
          setPersons(data.items)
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

  function changePage(newPage) {
    setLoading(true)
    setError(null)
    setPage(newPage)
  }

  return (
    <Container className="mt-4">
      <h1 className="mb-4">Persons</h1>

      {loading && <Spinner animation="border" />}

      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && !error && (
        <>
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>Name</th>
                <th>Birth Year</th>
                <th>Death Year</th>
              </tr>
            </thead>

            <tbody>
              {persons.map(person => (
                <tr key={person.nconst}>
                  <td>
                    <Link to={`/persons/${person.nconst}`}>
                      {person.primaryName}
                    </Link>
                  </td>
                  <td>{person.birthYear ?? 'N/A'}</td>
                  <td>{person.deathYear ?? 'N/A'}</td>
                </tr>
              ))}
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
    </Container>
  )
}