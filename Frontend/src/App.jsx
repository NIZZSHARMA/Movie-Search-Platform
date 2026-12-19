import { Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import TitlesPage from './pages/TitlesPage'

export default function App() {
  return (
    <>
      <Navigation />

      <Routes>
        <Route path="/" element={<TitlesPage />} />
      </Routes>
    </>
  )
}