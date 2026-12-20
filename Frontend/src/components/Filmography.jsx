import { useState, useEffect } from 'react'
import { Table, Button, Alert, Spinner } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { getPersonTitles } from '../api/personsApi'

export default function Filmography({ nconst }) {
  const [titles, setTitles] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    getPersonTitles(nconst, page, 10)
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
  }, [nconst, page])

  function changePage(newPage) {
    setLoading(true)
    setError(null)
    setPage(newPage)
  }

  return (
    <section className="mt-4">
      <h2>Filmography</h2>

      {loading && <Spinner animation="border" />}

      {!loading && error && (
        <Alert variant="danger">{error}</Alert>
      )}

      {!loading && !error && titles.length === 0 && (
        <p>No titles found.</p>
      )}

      {!loading && !error && titles.length > 0 && (
        <>
          <Table striped bordered hover responsive>
            <thead>
              <tr>
                <th>Title</th>
                <th>Year</th>
                <th>Type</th>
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
                  <td>{title.startYear ?? 'Unknown'}</td>
                  <td>{title.titleType}</td>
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