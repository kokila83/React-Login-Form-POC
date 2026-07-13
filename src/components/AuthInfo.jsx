// This small component explains the purpose of the POC to the user.
function AuthInfo() {
  return (
    <div className="poc-section">
      <h3>What this POC demonstrates</h3>
      <ul>
        <li>React form handling and validation</li>
        <li>JWT-style token generation for demo authentication</li>
        <li>Client-side session persistence with local storage</li>
      </ul>
      <p className="note">
        In a real application, the token should be issued by a backend and validated on protected requests.
      </p>
    </div>
  )
}

export default AuthInfo
