import React from 'react'

/**
 * FavouritesBar
 * A collapsible strip at the top showing how many photos are favourited.
 * Doubles as a filter toggle to show only favourites.
 *
 * Props:
 *  - count: number — how many photos are currently favourited
 *  - showingFavourites: boolean — whether "favourites only" filter is active
 *  - onToggleFilter: function — toggles the favourites-only view
 */
const FavouritesBar = ({ count, showingFavourites, onToggleFilter }) => {
  if (count === 0 && !showingFavourites) return null

  return (
    <div
      className={`flex items-center gap-3 px-5 py-3 rounded-2xl text-sm font-body transition-all duration-300 cursor-pointer select-none ${
        showingFavourites
          ? 'bg-blush-400 text-white shadow-md'
          : 'bg-white border border-blush-400/40 text-blush-500 hover:bg-blush-400/10'
      }`}
      onClick={onToggleFilter}
      role="button"
      aria-pressed={showingFavourites}
      aria-label="Toggle favourites filter"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="currentColor"
        className="w-4 h-4 flex-shrink-0"
      >
        <path d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z" />
      </svg>
      <span>
        {showingFavourites
          ? `Favourites (${count}) — click to show all`
          : `${count} favourited — click to view`}
      </span>
    </div>
  )
}

export default FavouritesBar
