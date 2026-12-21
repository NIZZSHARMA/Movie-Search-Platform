import { useState, useEffect } from 'react'
import { Table, Alert, Spinner } from 'react-bootstrap'
import { getPersonWords } from '../api/personsApi'

export default function PersonWords({ nconst }) {
  const [words, setWords] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    let active = true

    getPersonWords(nconst)
      .then(data => {
        if (active) {
          setWords(data)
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
    <section className="mt-4">
      <h2>Frequent Person Words</h2>

      {loading && <Spinner animation="border" role="status" />}

      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && !error && words.length === 0 && (
        <p>No words found.</p>
      )}

      {!loading && !error && words.length > 0 && (
        <Table striped bordered hover responsive>
          <thead>
            <tr>
              <th>Word</th>
              <th>Frequency</th>
            </tr>
          </thead>

          <tbody>
            {words.map(item => (
              <tr key={item.word}>
                <td>{item.word}</td>
                <td>{item.frequency}</td>
              </tr>
            ))}
          </tbody>
        </Table>
      )}
    </section>
  )
}