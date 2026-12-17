import { useState, useEffect } from 'react'
import { getTitles } from '../api/titlesApi'

export default function TitlesPage() {
  const [titles, setTitles] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    getTitles()
      .then(data => setTitles(data.items))
      .catch(error => setError(error.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return <p>Loading titles...</p>
  }

  if (error) {
    return <p>{error}</p>
  }

  return (
    <div>
      <h1>Movie Search Platform</h1>

      {titles.map(title => (
        <div key={title.tconst}>
          <h3>{title.primaryTitle}</h3>
          <p>Year: {title.startYear}</p>
          <p>Type: {title.titleType}</p>
        </div>
      ))}
    </div>
  )
}