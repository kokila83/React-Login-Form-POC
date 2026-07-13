# React Login Form with JWT-style Authentication POC

This project is a simple React-based login form demo that shows how a basic authentication flow can work in a frontend application.

## Project Goal

The goal of this project is to demonstrate:
- a login form in React
- basic form handling with state
- JWT-style token generation for a proof of concept
- storing the token in browser storage
- showing a logged-in dashboard view

This is a learning and portfolio project, not a production-ready authentication system.

## Tech Stack

- React
- Vite
- JavaScript
- CSS

## Project Structure

```text
src/
  components/
    LoginForm.jsx
    Dashboard.jsx
    AuthInfo.jsx
  pages/
    HomePage.jsx
  services/
    authService.js
  App.jsx
  main.jsx
```

## Authentication Flow

1. The app starts and loads the main page.
2. The page checks whether a token already exists in local storage.
3. If no token exists, the login form is shown.
4. The user enters email and password.
5. The app validates the credentials.
6. If valid, a demo JWT-style token is created.
7. The token is saved in local storage.
8. The app switches to the dashboard view.
9. On logout, the token is removed and the user returns to the login form.

## File Purpose

### src/main.jsx
Entry point of the application. It mounts the React app into the root element.

### src/App.jsx
Root component that renders the main page.

### src/pages/HomePage.jsx
Main page component that controls the authentication flow.

### src/components/LoginForm.jsx
Reusable component for the login form UI.

### src/components/Dashboard.jsx
Shows the logged-in view after authentication.

### src/components/AuthInfo.jsx
Explains the purpose of the POC.

### src/services/authService.js
Contains helper functions for validation, token creation, decoding, and storage.

## Demo Credentials

Use the following credentials for the demo login:
- Email: demo@example.com
- Password: password123

## How to Run

```bash
npm install
npm run dev
```

Then open the local URL shown by Vite.

## Build

```bash
npm run build
```

## Manual Testing Checklist

1. Start the app with `npm run dev`.
2. Open the local Vite URL in the browser.
3. Verify the login form is visible.
4. Enter the demo credentials:
   - Email: demo@example.com
   - Password: password123
5. Click Login.
6. Confirm the dashboard appears.
7. Confirm the decoded token payload is shown.
8. Click Logout.
9. Confirm the app returns to the login form.
10. Refresh the page and verify the behavior is consistent.

## Notes

This project is a basic POC and should not be treated as a full production authentication solution.

In a real application, authentication should be handled by a backend with:
- secure password validation
- real JWT signing and verification
- protected API routes
- proper token expiration handling
- secure storage methods such as HttpOnly cookies

## Interview Talking Points

You can use this project to explain:
- React state management
- component-based architecture
- handling form input
- basic authentication flow
- JWT-style token handling
- local storage persistence
- separation of concerns in a frontend app

## Resume Summary

Built a React authentication proof-of-concept that demonstrates a login flow, JWT-style token generation, token persistence, and conditional rendering for authenticated and unauthenticated states.
