# Lumière — Photo Gallery

A Photo Gallery Web App built with **React + Vite + Tailwind CSS** as part of the Celebrare Frontend Internship Pre-Screening Assignment.

---

## Features

| Requirement | Implementation |
|---|---|
| React + Vite + Tailwind setup | `vite.config.js`, `tailwind.config.js`, `postcss.config.js` |
| Fetch from Picsum API (30 photos) | `useFetchPhotos` custom hook with loading + error states |
| Responsive grid (4 / 2 / 1 cols) | Tailwind `grid-cols-1 md:grid-cols-2 lg:grid-cols-4` |
| Real-time search by author name | `useCallback` handler + `useMemo` filtered list |
| Favourites with `useReducer` | `favouritesReducer` — TOGGLE + LOAD actions |
| localStorage persistence | `loadFavouritesFromStorage` / `saveFavouritesToStorage` |
| Custom hook `useFetchPhotos` | Returns `{ photos, loading, error }` |
| `useCallback` + `useMemo` | `handleSearchChange` + `filteredPhotos` |

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open in browser
http://localhost:5173
```

---

## Project Structure

```
src/
├── hooks/
│   ├── useFetchPhotos.js       # Custom hook — fetches 30 photos from Picsum
│   └── favouritesReducer.js    # Reducer + localStorage helpers
├── components/
│   ├── Gallery.jsx             # Responsive grid of PhotoCards
│   ├── PhotoCard.jsx           # Single photo card with heart toggle
│   ├── SearchBar.jsx           # Controlled search input
│   └── FavouritesBar.jsx       # Toggle strip for favourites-only view
├── App.jsx                     # Root component — owns all state
├── main.jsx                    # React entry point
└── index.css                   # Tailwind directives + base styles
```

---

## Screen Recording Guide

Here's what to cover in your 5-minute recording:

### 1 — Show the app working
- App opens → loading spinner → 30 photos appear in a 4-column grid
- Type in the search box → photos filter in real time (no page reload)
- Click hearts → photos get favourited (pink heart)
- Refresh the page → favourited photos are still marked (localStorage)
- Click the favourites bar → only favourited photos are shown

### 2 — Open `useFetchPhotos.js`
*"This hook encapsulates all the data-fetching logic. It returns three things: `photos` — the array from the API; `loading` — a boolean that's true while the fetch is in flight, which I use to show the spinner; and `error` — a string set if the fetch throws or if the response is not OK. The `cancelled` flag prevents a setState call on an unmounted component."*

### 3 — Open `favouritesReducer.js` → `App.jsx` (useReducer section)
*"I used `useReducer` instead of `useState` because the favourites list involves conditional logic — I need to check if a photo already exists before deciding whether to add or remove it. With `useState` I'd be writing that logic inside the component. The reducer keeps it separate and testable. The two actions are `TOGGLE_FAVOURITE` — which adds or removes a photo — and `LOAD_FAVOURITES` — which replaces state with persisted data from localStorage on first mount."*

### 4 — Open `App.jsx` (useCallback + useMemo)
*"`handleSearchChange` is wrapped in `useCallback` so it gets a stable function reference between renders. Without it, every render creates a new function, which would cause `SearchBar` to re-render even when nothing related to it changed.*

*`filteredPhotos` is wrapped in `useMemo`. Filtering 30 photos is cheap, but the point is correctness: without `useMemo`, the filter runs on every single render — including when I click a heart icon to toggle a favourite. `useMemo` caches the result and only recomputes when `photos`, `searchQuery`, `favourites`, or `showingFavourites` actually changes."*

### 5 — One difficult part
Pick whichever was genuinely tricky — for example:
- *"The trickiest part was the `cancelled` flag inside `useFetchPhotos`. Without it, if the component unmounts before the fetch completes, React throws a warning about updating state on an unmounted component. The cleanup function returned from `useEffect` sets `cancelled = true`, and every `setState` call is guarded by `if (!cancelled)`."*

---

## API

Photos come from the free [Picsum Photos API](https://picsum.photos/v2/list?limit=30).  
No API key required.

---

## Tech Stack

- [React 18](https://react.dev/)
- [Vite 4](https://vitejs.dev/)
- [Tailwind CSS 3](https://tailwindcss.com/)
- [Picsum Photos API](https://picsum.photos/)
