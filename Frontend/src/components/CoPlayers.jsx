import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Table, Button, Alert, Spinner } from 'react-bootstrap'
import { getCoPlayers } from '../api/personsApi'

export default function CoPlayers({ nconst }) {
  const [coPlayers, setCoPlayers] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    getCoPlayers(nconst, page)
      .then(data => {
        if (active) {
          setCoPlayers(data.items)
          setTotalPages(data.totalPages)
          setError('')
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
  }, [nconst, page])

  function changePage(nextPage) {
    setLoading(true)
    setPage(nextPage)
  }

  return (
    <section className="mt-4">
      <h2>Frequent Co-players</h2>

      {loading && <Spinner animation="border" role="status" />}

      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && !error && coPlayers.length === 0 && (
        <p>No co-players found.</p>
      )}

      {!loading && !error && coPlayers.length > 0 && (
        <>
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>Person</th>
                <th>Shared Titles</th>
              </tr>
            </thead>

            <tbody>
              {coPlayers.map(person => (
                <tr key={person.nconst}>
                  <td>
                    <Link to={`/persons/${person.nconst}`}>
                      {person.primaryName}
                    </Link>
                  </td>
                  <td>{person.sharedTitleCount}</td>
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
    </section>
  )
}