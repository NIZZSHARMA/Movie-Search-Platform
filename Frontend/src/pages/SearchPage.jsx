import { useState } from 'react'
import { Container, Form, Button, Table, Alert, Spinner } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import { searchTitles, searchPersons } from '../api/searchApi'

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [searchType, setSearchType] = useState('titles')
  const [resultType, setResultType] = useState('titles')
  const [submittedQuery, setSubmittedQuery] = useState('')
  const [results, setResults] = useState([])
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(0)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [searched, setSearched] = useState(false)

  async function loadResults(keyword, type, pageNumber) {
    setLoading(true)
    setError('')

    try {
      const data = type === 'titles'
        ? await searchTitles(keyword, pageNumber)
        : await searchPersons(keyword, pageNumber)

      setResults(data.items)
      setPage(data.page)
      setTotalPages(data.totalPages)
      setResultType(type)
      setSubmittedQuery(keyword)
      setSearched(true)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  function handleSearch(event) {
    event.preventDefault()

    if (!query.trim()) {
      setError('Please enter a search keyword.')
      return
    }

    loadResults(query.trim(), searchType, 1)
  }

  return (
    <Container className="mt-4">
      <h2>Search</h2>

      <Form onSubmit={handleSearch}>
        <Form.Group className="mb-3">
          <Form.Label>Search type</Form.Label>
          <Form.Select
            value={searchType}
            onChange={event => setSearchType(event.target.value)}
          >
            <option value="titles">Titles</option>
            <option value="persons">Persons</option>
          </Form.Select>
        </Form.Group>

        <Form.Group className="mb-3">
          <Form.Label>Keyword</Form.Label>
          <Form.Control
            type="text"
            value={query}
            onChange={event => setQuery(event.target.value)}
            placeholder="Enter a search keyword"
            required
          />
        </Form.Group>

        <Button type="submit" disabled={loading}>
          Search
        </Button>
      </Form>

      {loading && <Spinner className="mt-3" />}

      {error && (
        <Alert variant="danger" className="mt-3">
          {error}
        </Alert>
      )}

      {!loading && !error && searched && results.length === 0 && (
        <Alert variant="info" className="mt-3">
          No results found.
        </Alert>
      )}

      {!loading && !error && results.length > 0 && (
        <>
          <Table striped bordered hover responsive className="mt-4">
            <thead>
              <tr>
                <th>Name</th>
                <th>Year</th>
              </tr>
            </thead>

            <tbody>
              {results.map(item => (
                <tr key={resultType === 'titles' ? item.tconst : item.nconst}>
                  <td>
                    {resultType === 'titles' ? (
                      <Link to={`/titles/${item.tconst}`}>
                        {item.primaryTitle}
                      </Link>
                    ) : (
                      <Link to={`/persons/${item.nconst}`}>
                        {item.primaryName}
                      </Link>
                    )}
                  </td>

                  <td>
                    {resultType === 'titles'
                      ? item.startYear ?? 'N/A'
                      : item.birthYear ?? 'N/A'}
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          <div className="d-flex justify-content-between align-items-center">
            <Button
              disabled={page <= 1}
              onClick={() =>
                loadResults(submittedQuery, resultType, page - 1)
              }
            >
              Previous
            </Button>

            <span>Page {page} of {totalPages}</span>

            <Button
              disabled={page >= totalPages}
              onClick={() =>
                loadResults(submittedQuery, resultType, page + 1)
              }
            >
              Next
            </Button>
          </div>
        </>
      )}
    </Container>
  )
}