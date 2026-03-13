/**
 * Reducer for managing the favourites list.
 *
 * Actions:
 *  - TOGGLE_FAVOURITE: adds a photo if not in list, removes it if already there
 *  - LOAD_FAVOURITES:  replaces the list with data loaded from localStorage (on app init)
 */
export const favouritesReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE_FAVOURITE': {
      const alreadyFaved = state.some((photo) => photo.id === action.payload.id)
      if (alreadyFaved) {
        // Remove from favourites
        return state.filter((photo) => photo.id !== action.payload.id)
      } else {
        // Add to favourites
        return [...state, action.payload]
      }
    }

    case 'LOAD_FAVOURITES': {
      // Replace state with persisted data from localStorage
      return action.payload
    }

    default:
      return state
  }
}

/**
 * Reads favourites from localStorage.
 * Returns an empty array if nothing is stored or JSON is corrupted.
 */
export const loadFavouritesFromStorage = () => {
  try {
    const stored = localStorage.getItem('gallery_favourites')
    return stored ? JSON.parse(stored) : []
  } catch {
    return []
  }
}

/**
 * Persists the favourites array to localStorage.
 */
export const saveFavouritesToStorage = (favourites) => {
  try {
    localStorage.setItem('gallery_favourites', JSON.stringify(favourites))
  } catch {
    // localStorage can fail in private-browsing mode; fail silently
    console.warn('Could not persist favourites to localStorage.')
  }
}
