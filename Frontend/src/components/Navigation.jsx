import { Container, Navbar, Nav } from 'react-bootstrap'
import { Link } from 'react-router-dom'

export default function Navigation() {
  return (
    <Navbar bg="dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand as={Link} to="/">
          Movie Search Platform
        </Navbar.Brand>

       <Nav>
  <Nav.Link as={Link} to="/">
    Titles
  </Nav.Link>

  <Nav.Link as={Link} to="/persons">
    Persons
  </Nav.Link>

  <Nav.Link as={Link} to="/login">
    Login
  </Nav.Link>

  <Nav.Link as={Link} to="/register">
    Register
  </Nav.Link>
  </Nav>
      </Container>
    </Navbar>
  )
}