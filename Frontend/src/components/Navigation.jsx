import { Container, Navbar, Nav } from 'react-bootstrap'
import { Link, useNavigate, useLocation } from 'react-router-dom'

export default function Navigation() {
    const navigate = useNavigate()
    const location = useLocation()

    const user = JSON.parse(sessionStorage.getItem('user'))
    const accessToken = sessionStorage.getItem('accessToken')
    const isLoggedIn = Boolean(user && accessToken)

    function handleLogout() {
        sessionStorage.removeItem('accessToken')
        sessionStorage.removeItem('user')
        navigate('/', { replace: true })
    }

    return (
        <Navbar bg="dark" data-bs-theme="dark">
            <Container>
                <Navbar.Brand as={Link} to="/">
                    Movie Search Platform
                </Navbar.Brand>

                <Nav key={location.key}>
                    <Nav.Link as={Link} to="/">
                        Titles
                    </Nav.Link>

                    <Nav.Link as={Link} to="/persons">
                        Persons
                    </Nav.Link>

                    <Nav.Link as={Link} to="/search">
                        Search
                    </Nav.Link>

                    {isLoggedIn ? (
                        <>
                            <Nav.Link as={Link} to="/bookmarks">
                                My Bookmarks
                            </Nav.Link>

                            <Nav.Link as={Link} to="/ratings">
                                My Ratings
                            </Nav.Link>

                            <Nav.Link as={Link} to="/search-history">
                                Search History
                            </Nav.Link>

                            <Nav.Link as={Link} to="/profile">
                                My Profile
                            </Nav.Link>

                            <Navbar.Text className="me-3">
                                Welcome, {user.username}
                            </Navbar.Text>

                            <Nav.Link as="button" onClick={handleLogout}>
                                Logout
                            </Nav.Link>
                        </>
                    ) : (
                        <>
                            <Nav.Link as={Link} to="/login">
                                Login
                            </Nav.Link>

                            <Nav.Link as={Link} to="/register">
                                Register
                            </Nav.Link>
                        </>
                    )}
                </Nav>
            </Container>
        </Navbar>
    )
}