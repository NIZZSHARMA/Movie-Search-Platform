import { Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { Table, Button, Alert, Spinner } from 'react-bootstrap'
import { getTitleCredits } from '../api/titlesApi'

export default function CastCrew({ tconst }) {
  const [credits, setCredits] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    getTitleCredits(tconst, page, 10)
      .then(data => {
        if (active) {
          setCredits(data.items)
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
  }, [tconst, page])

  function changePage(nextPage) {
    setLoading(true)
    setError(null)
    setPage(nextPage)
  }

  return (
    <section className="mt-4">
      <h2>Cast and Crew</h2>

      {loading && <Spinner animation="border" role="status" />}

      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && !error && (
        <>
          {credits.length === 0 ? (
            <p>No credits available.</p>
          ) : (
            <>
              <Table striped bordered responsive>
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Category</th>
                    <th>Job</th>
                    <th>Characters</th>
                  </tr>
                </thead>

                <tbody>
                  {credits.map(credit => (
                    <tr key={credit.ordering}>
                      <td> 
                        <Link to={`/persons/${credit.nconst}`}>
                         {credit.primaryName} 
                         </Link>
                         </td>
                      <td>{credit.category}</td>
                      <td>{credit.job || 'N/A'}</td>
                      <td>{credit.characters || 'N/A'}</td>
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
        </>
      )}
    </section>
  )
}