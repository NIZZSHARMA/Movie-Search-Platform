import { Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import TitlesPage from './pages/TitlesPage'
import TitleDetailsPage from './pages/TitleDetailsPage'

export default function App() {
  return (
    <>
      <Navigation />

      <Routes>
        <Route path="/" element={<TitlesPage />} />
        <Route path="/titles/:tconst" element={<TitleDetailsPage />} />
      </Routes>
    </>
  )
}