import { useState } from 'react'

// This component renders the login form UI.
function LoginForm({ onSubmit, error }) {
  // Local state for the typed email and password.
  const [email, setEmail] = useState('demo@example.com')
  const [password, setPassword] = useState('password123')

  // When the form is submitted, send the values to the parent component.
  function handleSubmit(event) {
    event.preventDefault()
    onSubmit(email, password)
  }

  return (
    <form className="login-form" onSubmit={handleSubmit}>
      <label>
        Email
        <input
          type="email"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          placeholder="demo@example.com"
        />
      </label>

      <label>
        Password
        <input
          type="password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          placeholder="password123"
        />
      </label>

      <button type="submit" className="primary-btn">
        Login
      </button>

      {/* Show error message only if there is one. */}
      {error && <p className="error">{error}</p>}
    </form>
  )
}

export default LoginForm
