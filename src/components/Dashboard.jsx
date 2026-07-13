// This component shows the logged-in view after authentication succeeds.
function Dashboard({ token, userInfo, onLogout }) {
  return (
    <div className="success-panel">
      <h2>Welcome back</h2>
      <p>You are signed in with a demo JWT token.</p>

      {/* Only show decoded payload if it exists. */}
      {userInfo && (
        <div className="token-preview">
          <strong>Decoded payload</strong>
          <pre>{JSON.stringify(userInfo, null, 2)}</pre>
        </div>
      )}

      <div className="token-box">
        <strong>Token</strong>
        <p>{token}</p>
      </div>

      <button type="button" className="secondary-btn" onClick={onLogout}>
        Logout
      </button>
    </div>
  )
}

export default Dashboard
