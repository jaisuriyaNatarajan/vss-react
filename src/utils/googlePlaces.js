// Google Places API - Reviews fetching
const PLACE_ID = 'ChIJ2TpkJoLxuzsRGAUWKRLXRL8' // VSS Spray Painting Place ID from Google Maps

// Fetch reviews from Google Places API
export const fetchGoogleReviews = async (apiKey) => {
  try {
    // Using Places API (New) - Place Details
    const response = await fetch(
      `https://places.googleapis.com/v1/places/${PLACE_ID}?fields=reviews,rating,userRatingCount&key=${apiKey}`,
      {
        headers: {
          'Content-Type': 'application/json',
          'X-Goog-FieldMask': 'reviews,rating,userRatingCount'
        }
      }
    )

    if (!response.ok) {
      throw new Error('Failed to fetch reviews')
    }

    const data = await response.json()
    return {
      reviews: data.reviews || [],
      rating: data.rating || 0,
      totalReviews: data.userRatingCount || 0
    }
  } catch (error) {
    console.error('Error fetching Google reviews:', error)
    return null
  }
}

// Alternative: Fetch using legacy Places API
export const fetchGoogleReviewsLegacy = async (apiKey) => {
  try {
    const response = await fetch(
      `https://maps.googleapis.com/maps/api/place/details/json?place_id=${PLACE_ID}&fields=reviews,rating,user_ratings_total&key=${apiKey}`
    )

    if (!response.ok) {
      throw new Error('Failed to fetch reviews')
    }

    const data = await response.json()
    
    if (data.status !== 'OK') {
      throw new Error(data.error_message || 'Places API error')
    }

    return {
      reviews: data.result?.reviews || [],
      rating: data.result?.rating || 0,
      totalReviews: data.result?.user_ratings_total || 0
    }
  } catch (error) {
    console.error('Error fetching Google reviews:', error)
    return null
  }
}

// Transform Google review to our format
export const transformGoogleReview = (review) => {
  // Handle both new API and legacy API formats
  const authorName = review.authorAttribution?.displayName || review.author_name || 'Anonymous'
  const profilePhoto = review.authorAttribution?.photoUri || review.profile_photo_url || null
  const rating = review.rating || 5
  const text = review.text?.text || review.text || ''
  const relativeTime = review.relativePublishTimeDescription || review.relative_time_description || ''
  
  return {
    name: authorName,
    initial: authorName.charAt(0).toUpperCase(),
    text: `"${text}"`,
    rating,
    relativeTime,
    profilePhoto,
    // Extract location from author URL or keep empty
    location: ''
  }
}

// Get star display string
export const getStarsDisplay = (rating) => {
  const fullStars = Math.floor(rating)
  const hasHalf = rating % 1 >= 0.5
  return '★'.repeat(fullStars) + (hasHalf ? '½' : '') + '☆'.repeat(5 - fullStars - (hasHalf ? 1 : 0))
}
