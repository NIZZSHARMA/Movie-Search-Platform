import CastCrew from '../components/CastCrew'
import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { Container, Row, Col, Button, Alert, Spinner } from 'react-bootstrap'
import { getTitleById } from '../api/titlesApi'
import { getTitleBookmark,addTitleBookmark, removeTitleBookmark} from '../api/bookmarksApi'
import UserRating from '../components/UserRating'
import PopularActors from '../components/PopularActors'
import SimilarTitles from '../components/SimilarTitles'

export default function TitleDetailsPage() {
    const { tconst } = useParams()
    const [title, setTitle] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const user = JSON.parse(sessionStorage.getItem('user'))
    const userId = user?.userId

    const [bookmarked, setBookmarked] = useState(false)
    const [bookmarkLoading, setBookmarkLoading] = useState(true)
    const [bookmarkError, setBookmarkError] = useState('')

    useEffect(() => {
        let active = true

        getTitleById(tconst)
            .then(data => {
                if (active) {
                    setTitle(data)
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
    }, [tconst])

    useEffect(() => {
        if (!userId) return

        let active = true

        getTitleBookmark(userId, tconst)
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
    }, [userId, tconst])

    async function handleBookmark() {
        setBookmarkLoading(true)
        setBookmarkError('')

        try {
            if (bookmarked) {
                await removeTitleBookmark(userId, tconst)
                setBookmarked(false)
            } else {
                await addTitleBookmark(userId, tconst)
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
            <Button as={Link} to="/" variant="secondary" className="mb-4">
                Back to Titles
            </Button>

            {loading && <Spinner animation="border" role="status" />}

            {error && <Alert variant="danger">{error}</Alert>}

            {!loading && !error && title && (
                <Row>
                    <Col md={4}>
                        {title.poster && title.poster !== 'N/A' ? (
                            <img
                                src={title.poster}
                                alt={title.primaryTitle}
                                className="img-fluid rounded"
                            />
                        ) : (
                            <p>Poster not available</p>
                        )}
                    </Col>

                    <Col md={8}>
                        <h1>{title.primaryTitle}</h1>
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

                        <p><strong>Original title:</strong> {title.originalTitle}</p>
                        <p><strong>Type:</strong> {title.titleType}</p>
                        <p><strong>Start year:</strong> {title.startYear ?? 'Unknown'}</p>
                        <p><strong>End year:</strong> {title.endYear ?? 'N/A'}</p>
                        <p><strong>Runtime:</strong> {title.runtimeMinutes ?? 'Unknown'} minutes</p>
                        <p><strong>Genres:</strong> {title.genres?.join(', ') || 'Unknown'}</p>
                        <p><strong>IMDb rating:</strong> {title.averageRating?.toFixed(1) ?? 'Not rated'} / 10</p>
                        <p><strong>Votes:</strong> {title.numVotes ?? 'N/A'}</p>

                        <h4>Plot</h4>
                        <p>{title.plot || 'Plot not available'}</p>
                        {userId && (
                        <UserRating
                        key={`${userId}-${tconst}`}
                         userId={userId}
                          tconst={tconst}
                         />
                        )}
                    </Col>
                </Row>
            )}
                       {!loading && !error && title && (
                <CastCrew
                    key={`cast-${tconst}`}
                    tconst={tconst}
                />
            )}

            {!loading && !error && title && (
                <PopularActors
                    key={`actors-${tconst}`}
                    tconst={tconst}
                />
            )}

            {!loading && !error && title && (
                <SimilarTitles
                    key={`similar-${tconst}`}
                    tconst={tconst}
                />
            )}
        </Container>
    )
}