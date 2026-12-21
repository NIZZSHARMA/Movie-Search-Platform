import { useState } from 'react'
import { Container, Form, Button, Table, Alert, Spinner } from 'react-bootstrap'
import { Link } from 'react-router-dom'
import {
  searchTitles,
  searchPersons,
  searchStructured,
  searchExactMatch,
  searchBestMatch,
  searchWordToWords
} from '../api/searchApi'

export default function SearchPage() {
  const [query, setQuery] = useState('')
  const [title, setTitle] = useState('')
  const [plot, setPlot] = useState('')
  const [character, setCharacter] = useState('')
  const [personName, setPersonName] = useState('')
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
    let data
    if (type === 'word-to-words') {
  data = await searchWordToWords(keyword)

  setResults(data)
  setPage(1)
  setTotalPages(1)
  setResultType(type)
  setSubmittedQuery(keyword)
  setSearched(true)
  return
}

    if (type === 'structured') {
      data = await searchStructured(
        keyword.title,
        keyword.plot,
        keyword.character,
        keyword.personName,
        pageNumber
      )
    } else if (type === 'titles') {
  data = await searchTitles(keyword, pageNumber)
} else if (type === 'exact-match') {
  data = await searchExactMatch(keyword, pageNumber)
} else if (type === 'best-match') {
  data = await searchBestMatch(keyword, pageNumber)
} else {
  data = await searchPersons(keyword, pageNumber)
}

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

  if (searchType === 'structured') {
    const filters = {
      title: title.trim(),
      plot: plot.trim(),
      character: character.trim(),
      personName: personName.trim()
    }

    if (!filters.title && !filters.plot &&
        !filters.character && !filters.personName) {
      setError('Please enter at least one search field.')
      return
    }

    loadResults(filters, searchType, 1)
    return
  }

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
            <option value="structured">Structured Search</option>
            <option value="exact-match">Exact Match</option>
            <option value="word-to-words">Word-to-Words</option>
<option value="best-match">Best Match</option>
          </Form.Select>
        </Form.Group>

        {searchType === 'structured' ? (
  <>
    <Form.Group className="mb-3">
      <Form.Label>Title</Form.Label>
      <Form.Control
        type="text"
        value={title}
        onChange={event => setTitle(event.target.value)}
      />
    </Form.Group>

    <Form.Group className="mb-3">
      <Form.Label>Plot</Form.Label>
      <Form.Control
        type="text"
        value={plot}
        onChange={event => setPlot(event.target.value)}
      />
    </Form.Group>

    <Form.Group className="mb-3">
      <Form.Label>Character</Form.Label>
      <Form.Control
        type="text"
        value={character}
        onChange={event => setCharacter(event.target.value)}
      />
    </Form.Group>

    <Form.Group className="mb-3">
      <Form.Label>Person Name</Form.Label>
      <Form.Control
        type="text"
        value={personName}
        onChange={event => setPersonName(event.target.value)}
      />
       </Form.Group>
       </>
         ) : (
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
)}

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
    {resultType === 'word-to-words' ? (
      <Table striped bordered hover responsive className="mt-4">
        <thead>
          <tr>
            <th>Word</th>
            <th>Frequency</th>
          </tr>
        </thead>

        <tbody>
          {results.map(item => (
            <tr key={item.word}>
              <td>{item.word}</td>
              <td>{item.frequency}</td>
            </tr>
          ))}
        </tbody>
      </Table>
    ) : (
      <>
        <Table striped bordered hover responsive className="mt-4">
          <thead>
            <tr>
              <th>Name</th>
              {resultType === 'best-match' && <th>Match Count</th>}
            </tr>
          </thead>

          <tbody>
            {results.map(item => (
              <tr key={resultType !== 'persons' ? item.tconst : item.nconst}>
                <td>
                  {resultType !== 'persons' ? (
                    <Link to={`/titles/${item.tconst}`}>
                      {item.primaryTitle}
                    </Link>
                  ) : (
                    <Link to={`/persons/${item.nconst}`}>
                      {item.primaryName}
                    </Link>
                  )}
                </td>

                {resultType === 'best-match' && (
                  <td>{item.matchCount}</td>
                )}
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
  </>
)}
    </Container>
  )
}