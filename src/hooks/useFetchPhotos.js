import { useState, useEffect } from 'react'

/**
 * Custom hook to fetch photos from the Picsum Photos API.
 * Returns: { photos, loading, error }
 *
 * - photos: array of photo objects from the API
 * - loading: boolean, true while the request is in-flight
 * - error: string | null, set if the fetch fails
 */
const useFetchPhotos = (limit = 30) => {
  const [photos, setPhotos] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    let cancelled = false // prevent state updates if component unmounts

    const fetchPhotos = async () => {
      setLoading(true)
      setError(null)

      try {
        const response = await fetch(
          `https://picsum.photos/v2/list?limit=${limit}`
        )

        if (!response.ok) {
          throw new Error(`Failed to fetch photos (status ${response.status})`)
        }

        const data = await response.json()

        if (!cancelled) {
          setPhotos(data)
        }
      } catch (err) {
        if (!cancelled) {
          setError(err.message || 'Something went wrong. Please try again.')
        }
      } finally {
        if (!cancelled) {
          setLoading(false)
        }
      }
    }

    fetchPhotos()

    // Cleanup: if the component unmounts before fetch completes, ignore result
    return () => {
      cancelled = true
    }
  }, [limit])

  return { photos, loading, error }
}

export default useFetchPhotos
