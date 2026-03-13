import React, { useState } from 'react'

/**
 * PhotoCard
 * Displays a single photo with author name and a heart icon to toggle favourite.
 *
 * Props:
 *  - photo: object { id, author, download_url, url, width, height }
 *  - isFavourited: boolean
 *  - onToggleFavourite: function(photo) — called when the heart is clicked
 */
const PhotoCard = ({ photo, isFavourited, onToggleFavourite }) => {
  const [imgLoaded, setImgLoaded] = useState(false)
  const [heartAnimate, setHeartAnimate] = useState(false)

  // Use a smaller, fixed-size image from Picsum for the grid
  const thumbUrl = `https://picsum.photos/id/${photo.id}/400/300`

  const handleHeartClick = () => {
    // Trigger brief heart-scale animation
    setHeartAnimate(true)
    setTimeout(() => setHeartAnimate(false), 300)
    onToggleFavourite(photo)
  }

  return (
    <div
      className="group relative overflow-hidden rounded-2xl bg-cream-200 shadow-sm hover:shadow-xl transition-all duration-500"
      style={{ animationFillMode: 'both' }}
    >
      {/* Image wrapper */}
      <div className="relative overflow-hidden aspect-[4/3]">
        {/* Skeleton shimmer while image loads */}
        {!imgLoaded && (
          <div className="absolute inset-0 bg-gradient-to-r from-cream-200 via-cream-50 to-cream-200 animate-pulse" />
        )}

        <img
          src={thumbUrl}
          alt={`Photo by ${photo.author}`}
          className={`w-full h-full object-cover transition-all duration-700 group-hover:scale-105 ${
            imgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
          onLoad={() => setImgLoaded(true)}
        />

        {/* Overlay gradient on hover */}
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-400" />
      </div>

      {/* Card footer */}
      <div className="flex items-center justify-between px-4 py-3">
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-widest text-gold-600 font-body font-medium mb-0.5">
            Photographer
          </p>
          <p className="text-sm font-body font-medium text-charcoal-800 truncate">
            {photo.author}
          </p>
        </div>

        {/* Heart / favourite button */}
        <button
          onClick={handleHeartClick}
          aria-label={isFavourited ? 'Remove from favourites' : 'Add to favourites'}
          className={`ml-3 flex-shrink-0 w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 ${
            isFavourited
              ? 'bg-blush-400 text-white'
              : 'bg-cream-200 text-charcoal-700 hover:bg-blush-400 hover:text-white'
          }`}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill={isFavourited ? 'currentColor' : 'none'}
            stroke="currentColor"
            strokeWidth={isFavourited ? 0 : 2}
            className={`w-4 h-4 transition-transform duration-200 ${
              heartAnimate ? 'scale-125' : 'scale-100'
            }`}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
            />
          </svg>
        </button>
      </div>
    </div>
  )
}

export default PhotoCard
