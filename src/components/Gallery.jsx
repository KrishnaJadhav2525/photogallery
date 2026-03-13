import React from 'react'
import PhotoCard from './PhotoCard'

/**
 * Gallery
 * Renders the responsive photo grid.
 *
 * Props:
 *  - photos: array of photo objects to render (already filtered)
 *  - favourites: array of favourited photo objects
 *  - onToggleFavourite: function(photo) — passed down to each PhotoCard
 */
const Gallery = ({ photos, favourites, onToggleFavourite }) => {
  if (photos.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="text-6xl mb-4">🔍</div>
        <p className="font-display text-2xl text-charcoal-800 mb-2">No photos found</p>
        <p className="font-body text-sm text-charcoal-700/60">
          Try a different photographer name
        </p>
      </div>
    )
  }

  const favouriteIds = new Set(favourites.map((f) => f.id))

  return (
    /*
     * Responsive grid:
     *  mobile  (default)  → 1 column
     *  tablet  (md: 768px) → 2 columns
     *  desktop (lg: 1024px) → 4 columns
     */
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
      {photos.map((photo, index) => (
        <div
          key={photo.id}
          className="animate-fade-up"
          style={{ animationDelay: `${Math.min(index * 40, 400)}ms` }}
        >
          <PhotoCard
            photo={photo}
            isFavourited={favouriteIds.has(photo.id)}
            onToggleFavourite={onToggleFavourite}
          />
        </div>
      ))}
    </div>
  )
}

export default Gallery
