import { useState, useEffect } from 'react'
import { fetchGoogleReviews, transformGoogleReview } from '@utils/googlePlaces'
import { trackEvent } from '@utils/analytics'

// Fallback reviews when API fails or during development
const fallbackReviews = [
  {
    text: '"My car was badly dented after a rear-end collision. VSS picked it up the same day, sorted the insurance, and returned it looking brand new. Absolutely recommend!"',
    name: 'Rajan Mehta',
    location: 'Mumbai',
    initial: 'R',
    rating: 5
  },
  {
    text: '"The paint job they did is flawless — perfectly matched my car\'s original colour. Fast, affordable, and completely hassle-free from pickup to delivery."',
    name: 'Priya Sharma',
    location: 'Pune',
    initial: 'P',
    rating: 5
  },
  {
    text: '"I had no idea how to handle the insurance claim. VSS managed everything and I got my car back within a week. Outstanding service and communication."',
    name: 'Arjun Nair',
    location: 'Bangalore',
    initial: 'A',
    rating: 5
  }
]

export const useGoogleReviews = () => {
  const [reviews, setReviews] = useState(fallbackReviews)
  const [rating, setRating] = useState(5)
  const [totalReviews, setTotalReviews] = useState(0)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [isLive, setIsLive] = useState(false)

  useEffect(() => {
    const loadReviews = async () => {
      const apiKey = import.meta.env.VITE_GOOGLE_PLACES_API_KEY

      // If no API key, use fallback reviews
      if (!apiKey) {
        console.warn('Google Places API key not configured. Using fallback reviews.')
        setLoading(false)
        return
      }

      try {
        setLoading(true)
        const data = await fetchGoogleReviews(apiKey)

        if (data && data.reviews && data.reviews.length > 0) {
          const transformedReviews = data.reviews
            .slice(0, 6) // Limit to 6 reviews for display
            .map(transformGoogleReview)
            .filter(review => review.text.length > 20) // Filter out very short reviews

          if (transformedReviews.length > 0) {
            setReviews(transformedReviews)
            setRating(data.rating)
            setTotalReviews(data.totalReviews)
            setIsLive(true)
            
            // Track successful API load
            trackEvent('Google Reviews', 'Load Success', `${transformedReviews.length} reviews`)
          }
        }
      } catch (err) {
        console.error('Failed to load Google reviews:', err)
        setError(err.message)
        trackEvent('Google Reviews', 'Load Error', err.message)
        // Keep fallback reviews on error
      } finally {
        setLoading(false)
      }
    }

    loadReviews()
  }, [])

  return {
    reviews,
    rating,
    totalReviews,
    loading,
    error,
    isLive // Indicates if reviews are from live API
  }
}

export default useGoogleReviews
