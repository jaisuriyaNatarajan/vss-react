import Container from '@components/Container'
import useReveal from '@hooks/useReveal'
import useGoogleReviews from '@hooks/useGoogleReviews'
import {
  ReviewsSection,
  SectionHeader,
  SectionTag,
  SectionTitle,
  SectionSub,
  RatingBadge,
  GoogleLogo,
  RatingText,
  RatingStars,
  TotalReviews,
  ReviewsGrid,
  ReviewCard,
  Stars,
  ReviewText,
  ReviewTime,
  Reviewer,
  ReviewerAvatar,
  ReviewerInfo,
  SkeletonCard,
  SkeletonLine,
  LiveBadge,
  ViewAllLink
} from './Reviews.styles'

const getStarsDisplay = (rating) => {
  return '★'.repeat(Math.round(rating))
}

const Reviews = () => {
  const { ref, isVisible } = useReveal({ trackSection: 'Reviews' })
  const { reviews, rating, totalReviews, loading, isLive } = useGoogleReviews()

  return (
    <ReviewsSection id="reviews" ref={ref}>
      <Container>
        <SectionHeader>
          <SectionTag>
            Testimonials {isLive && <LiveBadge>Live</LiveBadge>}
          </SectionTag>
          <SectionTitle>What Our Customers Say</SectionTitle>
          <SectionSub>
            {isLive 
              ? `Read ${totalReviews}+ reviews from real customers on Google Maps.`
              : 'Thousands of happy car owners trust VSS for their accident repairs.'
            }
          </SectionSub>
          {isLive && (
            <RatingBadge>
              <GoogleLogo 
                src="https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png" 
                alt="Google"
              />
              <RatingText>{rating.toFixed(1)}</RatingText>
              <RatingStars>{getStarsDisplay(rating)}</RatingStars>
              <TotalReviews>({totalReviews} reviews)</TotalReviews>
            </RatingBadge>
          )}
        </SectionHeader>

        <ReviewsGrid>
          {loading ? (
            // Loading skeletons
            [...Array(3)].map((_, index) => (
              <SkeletonCard key={index}>
                <SkeletonLine $width="100px" $height="20px" />
                <SkeletonLine $width="100%" $height="16px" />
                <SkeletonLine $width="90%" $height="16px" />
                <SkeletonLine $width="80%" $height="16px" $mb="24px" />
                <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
                  <SkeletonLine $width="44px" $height="44px" style={{ borderRadius: '50%', marginBottom: 0 }} />
                  <div>
                    <SkeletonLine $width="100px" $height="14px" $mb="4px" />
                    <SkeletonLine $width="60px" $height="12px" $mb="0" />
                  </div>
                </div>
              </SkeletonCard>
            ))
          ) : (
            reviews.slice(0, 6).map((review, index) => (
              <ReviewCard key={review.name + index} $visible={isVisible} $delay={index * 100}>
                <Stars>{getStarsDisplay(review.rating || 5)}</Stars>
                <ReviewText>
                  {review.text}
                  {review.relativeTime && (
                    <ReviewTime>{review.relativeTime}</ReviewTime>
                  )}
                </ReviewText>
                <Reviewer>
                  <ReviewerAvatar $hasImage={!!review.profilePhoto}>
                    {review.profilePhoto ? (
                      <img src={review.profilePhoto} alt={review.name} />
                    ) : (
                      review.initial
                    )}
                  </ReviewerAvatar>
                  <ReviewerInfo>
                    <strong>{review.name}</strong>
                    {review.location && <span>{review.location}</span>}
                  </ReviewerInfo>
                </Reviewer>
              </ReviewCard>
            ))
          )}
        </ReviewsGrid>

        {isLive && (
          <div style={{ textAlign: 'center' }}>
            <ViewAllLink 
              href="https://www.google.com/maps/place/vss+spray+painting+and+tinkering+works/@11.6927639,78.1146423,17z/data=!4m8!3m7!1s0x3babf18226643ad9:0xbf44d71229160518!8m2!3d11.6927639!4d78.1172172!9m1!1b1!16s%2Fg%2F11c1zxhq75"
              target="_blank"
              rel="noopener noreferrer"
            >
              View all {totalReviews} reviews on Google
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M7 17L17 7M17 7H7M17 7V17" />
              </svg>
            </ViewAllLink>
          </div>
        )}
      </Container>
    </ReviewsSection>
  )
}

export default Reviews
