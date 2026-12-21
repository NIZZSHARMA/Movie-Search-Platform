import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Container, Button, Alert, Spinner } from 'react-bootstrap'
import { getPersonById } from '../api/personsApi'
import { getPersonImage } from '../api/tmdbApi'
import Filmography from '../components/Filmography'
import {getPersonBookmark, addPersonBookmark, removePersonBookmark} from '../api/bookmarksApi'
import CoPlayers from '../components/CoPlayers'
import PersonRating from '../components/PersonRating'
import PersonWords from '../components/PersonWords'
export default function PersonDetailsPage() {
  const { nconst } = useParams()
  const [person, setPerson] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [personImage, setPersonImage] = useState(null)

  const user = JSON.parse(sessionStorage.getItem('user'))
  const userId = user?.userId

  const [bookmarked, setBookmarked] = useState(false)
  const [bookmarkLoading, setBookmarkLoading] = useState(true)
  const [bookmarkError, setBookmarkError] = useState('')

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

  useEffect(() => {
    if (!userId) return

    let active = true

    getPersonBookmark(userId, nconst)
      .then(() => {
        if (active) {
          setBookmarked(true)
          setBookmarkError('')
        }
      })
      .catch(error => {
        if (active) {
          setBookmarked(false)

          if (error.message !== 'Request failed: 404') {
            setBookmarkError(error.message)
          } else {
            setBookmarkError('')
          }
        }
      })
      .finally(() => {
        if (active) {
          setBookmarkLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [userId, nconst])

  useEffect(() => {
  let active = true

  getPersonImage(nconst)
    .then(image => {
      if (active) {
        setPersonImage(image)
      }
    })
    .catch(() => {
      if (active) {
        setPersonImage(null)
      }
    })

  return () => {
    active = false
  }
}, [nconst])
  async function handleBookmark() {
    setBookmarkLoading(true)
    setBookmarkError('')

    try {
      if (bookmarked) {
        await removePersonBookmark(userId, nconst)
        setBookmarked(false)
      } else {
        await addPersonBookmark(userId, nconst)
        setBookmarked(true)
      }
    } catch (error) {
      setBookmarkError(error.message)
    } finally {
      setBookmarkLoading(false)
    }
  }

  return (
    <Container className="py-4">
      <Button as={Link} to="/persons" variant="secondary" className="mb-4">
        Back to Persons
      </Button>

      {loading && <Spinner animation="border" role="status" />}

      {error && <Alert variant="danger">{error}</Alert>}

      {!loading && !error && person && (
        <div>
          <h1>{person.primaryName}</h1>
          {personImage && (
  <div className="mb-3">
    <img
      src={personImage}
      alt={person.primaryName}
      width="200"
      className="img-fluid rounded"
    />
  </div>
)}

          {userId && (
            <Button
              variant={bookmarked ? 'outline-danger' : 'primary'}
              onClick={handleBookmark}
              disabled={bookmarkLoading}
              className="mb-3"
            >
              {bookmarkLoading
                ? 'Loading...'
                : bookmarked
                  ? 'Remove Bookmark'
                  : 'Add Bookmark'}
            </Button>
          )}

          {bookmarkError && (
            <Alert variant="danger">{bookmarkError}</Alert>
          )}

          <p>
            <strong>Birth year:</strong> {person.birthYear ?? 'Unknown'}
          </p>

          <p>
            <strong>Death year:</strong> {person.deathYear ?? 'N/A'}
          </p>
          <PersonRating key={nconst} nconst={nconst} />
        </div>
      )}

     {!loading && !error && person && (
  <Filmography
    key={`filmography-${nconst}`}
    nconst={nconst}
  />
)}

{!loading && !error && person && (
  <CoPlayers
    key={`coplayers-${nconst}`}
    nconst={nconst}
  />
)}
{!loading && !error && person && (
  <PersonWords
    key={`words-${nconst}`}
    nconst={nconst}
  />
)}
    </Container>
  )
}