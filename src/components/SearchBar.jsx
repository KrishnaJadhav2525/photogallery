import React from 'react'

/**
 * SearchBar
 * A controlled text input for filtering photos by author name.
 *
 * Props:
 *  - value: string — current search query (controlled)
 *  - onChange: function(e) — called on every keystroke
 *  - resultCount: number — how many photos currently match the filter
 *  - totalCount: number — total photos fetched
 */
const SearchBar = ({ value, onChange, resultCount, totalCount }) => {
  return (
    <div className="w-full max-w-2xl mx-auto">
      <div className="relative">
        {/* Search icon */}
        <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-5 h-5 text-gold-500"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
        </div>

        <input
          type="text"
          value={value}
          onChange={onChange}
          placeholder="Search by photographer name…"
          className="w-full pl-12 pr-12 py-3.5 bg-white border border-cream-200 rounded-2xl text-charcoal-800 font-body text-sm placeholder-charcoal-700/40 shadow-sm focus:outline-none focus:border-gold-500 focus:ring-2 focus:ring-gold-400/20 transition-all duration-200"
        />

        {/* Clear button */}
        {value && (
          <button
            onClick={() => onChange({ target: { value: '' } })}
            className="absolute inset-y-0 right-4 flex items-center text-charcoal-700/40 hover:text-charcoal-800 transition-colors"
            aria-label="Clear search"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-4 h-4"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
            </svg>
          </button>
        )}
      </div>

      {/* Result count hint */}
      {value && (
        <p className="mt-2 text-xs font-body text-charcoal-700/60 text-center">
          Showing{' '}
          <span className="font-medium text-gold-600">{resultCount}</span> of {totalCount} photos
          {resultCount === 0 && (
            <span className="ml-1 text-blush-500">— no match found</span>
          )}
        </p>
      )}
    </div>
  )
}

export default SearchBar
