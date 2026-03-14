import React, { useReducer, useCallback, useMemo, useEffect, useState } from 'react'
import useFetchPhotos from './hooks/useFetchPhotos'
import {
  favouritesReducer,
  loadFavouritesFromStorage,
  saveFavouritesToStorage,
} from './hooks/favouritesReducer'
import Gallery from './components/Gallery'
import SearchBar from './components/SearchBar'
import FavouritesBar from './components/FavouritesBar'

/**
 * App — root component
 *
 * State owned here:
 *  - photos / loading / error   → from custom hook useFetchPhotos
 *  - favourites                 → managed via useReducer (req #5)
 *  - searchQuery                → plain string state for the search input
 *  - showingFavourites          → boolean toggle to view only faved photos
 *
 * Performance hooks (req #7):
 *  - useCallback  on handleSearchChange so it isn't recreated on every render
 *  - useMemo      to compute filteredPhotos instead of re-filtering on every render
 */
const App = () => {
  // ─── Data fetching via custom hook (req #6) ──────────────────────────────
  const { photos, loading, error } = useFetchPhotos(30)

  // ─── Favourites via useReducer (req #5) ──────────────────────────────────
  const [favourites, dispatch] = useReducer(
    favouritesReducer,
    [], // initial state — will be overwritten by LOAD_FAVOURITES on mount
  )

  // ─── Search query state ───────────────────────────────────────────────────
  const [searchQuery, setSearchQuery] = useState('')

  // ─── Favourites-only filter toggle ───────────────────────────────────────
  const [showingFavourites, setShowingFavourites] = useState(false)

  // ─── Load persisted favourites from localStorage on first mount ───────────
  useEffect(() => {
    const stored = loadFavouritesFromStorage()
    if (stored.length > 0) {
      dispatch({ type: 'LOAD_FAVOURITES', payload: stored })
    }
  }, [])

  // ─── Persist favourites to localStorage whenever the list changes ─────────
  useEffect(() => {
    saveFavouritesToStorage(favourites)
  }, [favourites])

  // ─── useCallback: stable reference for the search change handler (req #7) ─
  //
  // Without useCallback, a new function is created on every render.
  // SearchBar receives this as a prop — useCallback ensures SearchBar does
  // not re-render unnecessarily if its other props haven't changed.
  const handleSearchChange = useCallback((e) => {
    setSearchQuery(e.target.value)
    // If user starts typing while in favourites view, exit that view
    if (showingFavourites) setShowingFavourites(false)
  }, [showingFavourites])

  // ─── useCallback: stable reference for the favourite toggle handler ───────
  const handleToggleFavourite = useCallback((photo) => {
    dispatch({ type: 'TOGGLE_FAVOURITE', payload: photo })
  }, []) // dispatch is stable — no deps needed

  // ─── useMemo: compute the filtered list only when deps change (req #7) ────
  //
  // Without useMemo, we re-filter all 30 photos on EVERY render (e.g. when
  // a heart is clicked). useMemo caches the result and only recomputes when
  // photos, searchQuery, or showingFavourites actually changes.
  const filteredPhotos = useMemo(() => {
    let source = photos

    // If "favourites only" mode is active, restrict to favourited photos
    if (showingFavourites) {
      const favIds = new Set(favourites.map((f) => f.id))
      source = photos.filter((p) => favIds.has(p.id))
    }

    // Apply author-name search filter (case-insensitive)
    const query = searchQuery.trim().toLowerCase()
    if (!query) return source

    return source.filter((photo) =>
      photo.author.toLowerCase().includes(query)
    )
  }, [photos, searchQuery, favourites, showingFavourites])

  // ─────────────────────────────────────────────────────────────────────────
  // Render
  // ─────────────────────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-cream-100">
      {/* ── Header ── */}
      <header className="pt-14 pb-10 px-6 text-center">
        <p className="font-body text-xs uppercase tracking-[0.25em] text-gold-600 mb-3">
          Curated Collection
        </p>
        <h1 className="font-display text-5xl md:text-6xl text-charcoal-900 leading-tight">
          Lumière
        </h1>
        <p className="mt-3 font-body text-sm text-charcoal-700/60 max-w-xs mx-auto">
          A gallery of beautiful photography from around the world
        </p>

        {/* Decorative line */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <div className="h-px w-16 bg-gradient-to-r from-transparent to-gold-400" />
          <div className="w-1.5 h-1.5 rounded-full bg-gold-500" />
          <div className="h-px w-16 bg-gradient-to-l from-transparent to-gold-400" />
        </div>
      </header>

      {/* ── Controls: Search + Favourites bar ── */}
      <div className="px-6 md:px-10 max-w-7xl mx-auto mb-8 flex flex-col items-center gap-4">
        <SearchBar
          value={searchQuery}
          onChange={handleSearchChange}
          resultCount={filteredPhotos.length}
          totalCount={photos.length}
        />

        <FavouritesBar
          count={favourites.length}
          showingFavourites={showingFavourites}
          onToggleFilter={() => {
            setShowingFavourites((prev) => !prev)
            setSearchQuery('')
          }}
        />
      </div>

      {/* ── Main content ── */}
      <main className="px-6 md:px-10 max-w-7xl mx-auto pb-20">
        {/* Loading state */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-32 gap-5">
            <div className="relative w-12 h-12">
              <div className="absolute inset-0 rounded-full border-2 border-gold-400/20" />
              <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-gold-500 animate-spin" />
            </div>
            <p className="font-body text-sm text-charcoal-700/60 tracking-wide">
              Fetching photographs…
            </p>
          </div>
        )}

        {/* Error state */}
        {!loading && error && (
          <div className="flex flex-col items-center justify-center py-24 text-center gap-4">
            <div className="w-14 h-14 rounded-full bg-blush-400/20 flex items-center justify-center">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="w-7 h-7 text-blush-500"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
                />
              </svg>
            </div>
            <div>
              <p className="font-display text-xl text-charcoal-900 mb-1">
                Could not load photos
              </p>
              <p className="font-body text-sm text-charcoal-700/60">{error}</p>
            </div>
            <button
              onClick={() => window.location.reload()}
              className="mt-2 px-6 py-2.5 bg-charcoal-900 text-cream-50 rounded-xl font-body text-sm hover:bg-charcoal-800 transition-colors"
            >
              Try again
            </button>
          </div>
        )}

        {/* Gallery grid */}
        {!loading && !error && (
          <Gallery
            photos={filteredPhotos}
            favourites={favourites}
            onToggleFavourite={handleToggleFavourite}
          />
        )}
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-cream-200 py-8 px-6 text-center">
        <p className="font-body text-xs text-charcoal-700/40 tracking-wide">
          Photos via{' '}
          <a
            href="https://picsum.photos"
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-2 hover:text-gold-600 transition-colors"
          >
            Picsum Photos
          </a>
        </p>
      </footer>
    </div>
  )
}

export default App
