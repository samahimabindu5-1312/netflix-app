# Netflix-Style Movie App

A modern, responsive movie discovery web app built with React + Vite. Features authentication, OMDb API integration, and a Netflix-inspired dark UI.

## Features

- **Authentication** – Signup, login, protected routes, localStorage-based mock auth
- **Movie Search** – Debounced search via OMDb API
- **Trending Movies** – Curated selection on the home dashboard
- **Movie Details** – Full details page with poster, plot, cast, ratings
- **Favorites / Watchlist** – Add/remove movies, persisted in localStorage
- **Responsive Design** – Mobile, tablet, desktop
- **Netflix Dark Theme** – Sticky navbar, hover animations, loading states

## Tech Stack

- React 18 + Vite
- React Router v6
- React Context (Auth, Search, Favorites)
- OMDb API

## Project Structure

```
src/
├── components/     # Reusable UI components
├── context/        # Auth, Search, Favorites contexts
├── hooks/          # useDebounce, useMovies
├── pages/          # Signup, Login, Home, MovieDetails
├── services/       # OMDb API client
├── styles/         # CSS modules
├── App.jsx
└── main.jsx
```

## Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Environment**  
   Ensure `.env` contains your OMDb API key:

   ```
   VITE_OMDB_API_KEY=c1381d71
   ```

3. **Run dev server**

   ```bash
   npm run dev
   ```

4. **Build for production**

   ```bash
   npm run build
   npm run preview
   ```

## Routes

- `/signup` – Sign up
- `/login` – Sign in
- `/home` – Movie dashboard (protected)
- `/movie/:id` – Movie details (protected)

## API

Uses [OMDb API](https://www.omdbapi.com/). API key is set in `.env` as `VITE_OMDB_API_KEY`.
