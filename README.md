# Netflex – Netflix-style Movie Streaming Frontend

A production-style React frontend for a movie streaming app: dark theme, auth (localStorage), and OMDb-powered movie browse with horizontal rows and detail modals.

## Tech Stack

- **React 19** + **Vite 7**
- **Tailwind CSS** for styling
- **React Router** for routing
- **Axios** for API calls
- **Local Storage** for auth (temporary; replace with real backend later)

## Features

- **Auth**: Sign up / Sign in with validation, show-hide password, remember me, forgot password link
- **Protected routes**: `/home` requires login; redirects to `/login`
- **Home**: Multiple movie rows (Marvel, Batman, Action, Comedy) via OMDb API
- **Movie modal**: Click any movie for full details (plot, ratings, runtime)
- **Navbar**: Logo, search (OMDb), logout; sticky, responsive
- **UI**: Dark theme (#141414), red accent (#E50914), hover scale on cards, loading and empty states

## Project Structure

```
src/
  components/   # Navbar, MovieCard, MovieRow, MovieModal, LoadingSpinner, EmptyState
  pages/        # Login, Signup, Home
  services/     # api.js (OMDb), authService.js
  context/      # AuthContext (auth state + localStorage)
  routes/       # Router config + PrivateRoute
```

## Setup & Run

```bash
npm install
npm run dev
```

Then open **http://localhost:5173**. Sign up first, then you can sign in and use the app.

## Build

```bash
npm run build
npm run preview   # preview production build
```

## API

- **OMDb API** is used with the key in `src/services/api.js`. Replace or move to env for production.
- Auth is stored in localStorage under `netflex_users` and `netflex_current` (temporary; replace with real auth).

## Notes

- First-time users must **Sign up**; then use the same email/password to **Sign in** on later visits.
- Search in the navbar queries OMDb and opens the same movie detail modal on result click.
