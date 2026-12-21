import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Container, Form, Button, Alert, Spinner } from 'react-bootstrap'
import { getUser, updateUser, deleteUser } from '../api/usersApi'

export default function ProfilePage() {
  const navigate = useNavigate()

  const user = JSON.parse(sessionStorage.getItem('user'))
  const userId = user?.userId

  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  useEffect(() => {
    if (!userId) return

    let active = true

    getUser(userId)
      .then(data => {
        if (active) {
          setUsername(data.username)
          setEmail(data.email)
        }
      })
      .catch(err => {
        if (active) {
          setError(err.message)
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
  }, [userId])

  async function handleUpdate(event) {
    event.preventDefault()
    setError('')
    setSuccess('')
    setSaving(true)

    try {
      const data = {
        username: username.trim(),
        email: email.trim()
      }

      if (password !== '') {
        data.password = password
      }

      const updatedUser = await updateUser(userId, data)

      sessionStorage.setItem(
        'user',
        JSON.stringify(updatedUser)
      )

      setUsername(updatedUser.username)
      setEmail(updatedUser.email)
      setPassword('')
      setSuccess('Profile updated successfully.')

      navigate('/profile', { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  async function handleDelete() {
    const confirmed = window.confirm(
      'Are you sure you want to permanently delete your account?'
    )

    if (!confirmed) return

    setError('')
    setSuccess('')
    setSaving(true)

    try {
      await deleteUser(userId)

      sessionStorage.removeItem('user')
      sessionStorage.removeItem('accessToken')

      navigate('/', { replace: true })
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (!userId) {
    return (
      <Container className="py-4">
        <Alert variant="warning">
          Please <Link to="/login">login</Link> to view your profile.
        </Alert>
      </Container>
    )
  }

  return (
    <Container className="py-4">
      <h1 className="mb-4">My Profile</h1>

      {loading && <Spinner animation="border" role="status" />}

      {error && <Alert variant="danger">{error}</Alert>}

      {success && <Alert variant="success">{success}</Alert>}

      {!loading && (
        <>
          <Form onSubmit={handleUpdate}>
            <Form.Group className="mb-3" controlId="username">
              <Form.Label>Username</Form.Label>

              <Form.Control
                type="text"
                value={username}
                onChange={event => setUsername(event.target.value)}
                minLength={3}
                maxLength={100}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="email">
              <Form.Label>Email</Form.Label>

              <Form.Control
                type="email"
                value={email}
                onChange={event => setEmail(event.target.value)}
                maxLength={254}
                required
              />
            </Form.Group>

            <Form.Group className="mb-3" controlId="password">
              <Form.Label>New Password (optional)</Form.Label>

              <Form.Control
                type="password"
                value={password}
                onChange={event => setPassword(event.target.value)}
                minLength={8}
                maxLength={128}
                autoComplete="new-password"
              />

              <Form.Text>
                Leave blank to keep your current password.
              </Form.Text>
            </Form.Group>

            <Button type="submit" disabled={saving}>
              Save Changes
            </Button>
          </Form>

          <hr className="my-4" />

          <h2>Delete Account</h2>

          <p>Permanently delete your account.</p>

          <Button
            variant="outline-danger"
            onClick={handleDelete}
            disabled={saving}
          >
            Delete Account
          </Button>
        </>
      )}
    </Container>
  )
}