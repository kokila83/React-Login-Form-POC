// Demo credentials used for the POC login.
const DEMO_EMAIL = 'demo@example.com'
const DEMO_PASSWORD = 'password123'

// Check whether the entered credentials match the demo values.
export function validateDemoCredentials(email, password) {
  return email.trim() === DEMO_EMAIL && password === DEMO_PASSWORD
}

// Create a simple JWT-like token for demo authentication.
export function createDemoJwt(emailValue) {
  // Create the header part of the token.
  const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }))
  // Create the payload part of the token.
  const payload = btoa(
    JSON.stringify({
      sub: emailValue,
      role: 'demo-user',
      exp: Date.now() + 60 * 60 * 1000,
      issuedAt: new Date().toISOString(),
    }),
  )

  // Join header, payload, and a dummy signature.
  return `${header}.${payload}.demo-signature`
}

// Decode the payload from a JWT-like token.
export function decodeJwt(jwtToken) {
  try {
    const payload = jwtToken.split('.')[1]
    const normalized = payload.replace(/-/g, '+').replace(/_/g, '/')
    return JSON.parse(atob(normalized))
  } catch {
    return null
  }
}

// Save the token in browser storage so the user stays logged in after refresh.
export function saveToken(token) {
  localStorage.setItem('jwt_token', token)
}

// Read the saved token from storage.
export function getStoredToken() {
  return localStorage.getItem('jwt_token') || ''
}

// Remove the stored token during logout.
export function clearStoredToken() {
  localStorage.removeItem('jwt_token')
}

export { DEMO_EMAIL, DEMO_PASSWORD }
