import { useEffect, useState } from 'react'
import LoginForm from '../components/LoginForm'
import Dashboard from '../components/Dashboard'
import AuthInfo from '../components/AuthInfo'
import {
  clearStoredToken,
  createDemoJwt,
  decodeJwt,
  getStoredToken,
  saveToken,
  validateDemoCredentials,
} from '../services/authService'

// This is the main page component that controls the login experience.
function HomePage() {
  // Store the token from browser storage when the page loads.
  const [token, setToken] = useState(getStoredToken())
  // Store error message for login failure.
  const [error, setError] = useState('')
  // Store decoded token information to display after login.
  const [userInfo, setUserInfo] = useState(null)

  // Run this effect whenever the token changes.
  useEffect(() => {
    if (token) {
      setUserInfo(decodeJwt(token))
    } else {
      setUserInfo(null)
    }
  }, [token])

  // Called when the login form submits valid credentials.
  function handleLogin(email, password) {
    if (validateDemoCredentials(email, password)) {
      const demoToken = createDemoJwt(email)
      setToken(demoToken)
      saveToken(demoToken)
      setError('')
    } else {
      setError('Use demo@example.com and password123 to simulate login.')
    }
  }

  // Clear the session and remove the token from storage.
  function handleLogout() {
    setToken('')
    clearStoredToken()
    setError('')
  }

  return (
    <main className="app-shell">
      <section className="card">
        <div className="card-header">
          <p className="eyebrow">React + JWT POC</p>
          <h1>Simple Login Flow</h1>
          <p className="subtitle">
            A lightweight proof of concept showing a login form and token-based session state.
          </p>
        </div>

        {/* If no token exists, show the login form and explanation. */}
        {!token ? (
          <>
            <LoginForm onSubmit={handleLogin} error={error} />
            <AuthInfo />
          </>
        ) : (
          // If a token exists, show the dashboard view.
          <Dashboard token={token} userInfo={userInfo} onLogout={handleLogout} />
        )}
      </section>
    </main>
  )
}

export default HomePage
