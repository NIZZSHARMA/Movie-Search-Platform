import { Routes, Route } from 'react-router-dom'
import Navigation from './components/Navigation'
import TitlesPage from './pages/TitlesPage'
import TitleDetailsPage from './pages/TitleDetailsPage'
import PersonDetailsPage from './pages/PersonDetailsPage'
import PersonsPage from './pages/PersonsPage'
import LoginPage from './pages/LoginPage'
import RegisterPage from './pages/RegisterPage'
import SearchPage from './pages/SearchPage'
import BookmarksPage from './pages/BookmarksPage'
import MyRatingsPage from './pages/MyRatingsPage'
import SearchHistoryPage from './pages/SearchHistoryPage'
import ProfilePage from './pages/ProfilePage'

export default function App() {
  return (
    <>
      <Navigation />

      <Routes>
        <Route path="/" element={<TitlesPage />} />
        <Route path="/titles/:tconst" element={<TitleDetailsPage />} />
        <Route path="/persons/:nconst" element={<PersonDetailsPage />}/>
        <Route path="/persons" element={<PersonsPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/bookmarks" element={<BookmarksPage />} />
        <Route path="/ratings" element={<MyRatingsPage />} />
        <Route path="/search-history" element={<SearchHistoryPage />} />
        <Route path="/profile" element={<ProfilePage />} />
      </Routes>
    </>
  )
}