import styled, { keyframes } from 'styled-components'
import { media } from '@styles/theme'

export const ReviewsSection = styled.section`
  padding: 100px 0;
  background: ${({ theme }) => theme.colors.gray50};

  ${media.md} {
    padding: 60px 0;
  }
`

export const SectionHeader = styled.div`
  text-align: center;
  max-width: 720px;
  margin: 0 auto 60px;
`

export const SectionTag = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 14px;
  font-weight: 600;
  letter-spacing: 1px;
  text-transform: uppercase;
  color: ${({ theme }) => theme.colors.brandBlue};
  background: rgba(29, 101, 209, 0.08);
  padding: 4px 14px;
  border-radius: 20px;
  margin-bottom: 12px;

  ${media.md} {
    font-size: 12px;
    padding: 3px 10px;
  }
`

export const SectionTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 40px;
  color: ${({ theme }) => theme.colors.gray900};
  line-height: 1.2;
  margin-bottom: 16px;

  ${media.lg} {
    font-size: 34px;
  }

  ${media.md} {
    font-size: 26px;
  }

  ${media.sm} {
    font-size: 22px;
  }
`

export const SectionSub = styled.p`
  font-size: 18px;
  color: ${({ theme }) => theme.colors.gray600};
  line-height: 1.7;

  ${media.lg} {
    font-size: 16px;
  }

  ${media.md} {
    font-size: 14px;
    line-height: 22px;
  }

  ${media.sm} {
    font-size: 13px;
  }
`

export const RatingBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  background: ${({ theme }) => theme.colors.white};
  padding: 8px 16px;
  border-radius: 24px;
  box-shadow: ${({ theme }) => theme.shadows.xs};
  margin-top: 16px;
`

export const GoogleLogo = styled.img`
  height: 20px;
  width: auto;
`

export const RatingText = styled.span`
  font-size: 16px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.gray900};
`

export const RatingStars = styled.span`
  color: ${({ theme }) => theme.colors.warning};
  font-size: 16px;
  letter-spacing: 1px;
`

export const TotalReviews = styled.span`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.gray600};
`

export const ReviewsGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;

  ${media.lg} {
    grid-template-columns: repeat(2, 1fr);
  }

  ${media.md} {
    grid-template-columns: 1fr;
  }
`

export const ReviewCard = styled.div`
  background: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.radii.md};
  padding: 36px 32px;
  border: 1px solid ${({ theme }) => theme.colors.gray100};
  box-shadow: ${({ theme }) => theme.shadows.xs};
  transition: ${({ theme }) => theme.transitions.default};
  opacity: ${({ $visible }) => $visible ? 1 : 0};
  transform: translateY(${({ $visible }) => $visible ? 0 : '30px'});
  transition-delay: ${({ $delay }) => $delay}ms;

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${({ theme }) => theme.shadows.lg};
  }

  ${media.md} {
    padding: 24px 20px;
  }
`

export const Stars = styled.div`
  color: ${({ theme }) => theme.colors.warning};
  font-size: 20px;
  margin-bottom: 16px;
  letter-spacing: 2px;

  ${media.md} {
    font-size: 16px;
    margin-bottom: 12px;
  }
`

export const ReviewText = styled.p`
  font-size: 16px;
  color: ${({ theme }) => theme.colors.gray700};
  line-height: ${({ theme }) => theme.lineHeights.relaxed};
  margin-bottom: 24px;
  font-style: italic;
  display: -webkit-box;
  -webkit-line-clamp: 5;
  -webkit-box-orient: vertical;
  overflow: hidden;

  ${media.lg} {
    font-size: 15px;
  }

  ${media.md} {
    font-size: 14px;
    line-height: 1.65;
    margin-bottom: 16px;
  }

  ${media.sm} {
    font-size: 13px;
  }
`

export const ReviewTime = styled.span`
  display: block;
  font-size: 12px;
  color: ${({ theme }) => theme.colors.gray600};
  margin-top: 8px;
  font-style: normal;
`

export const Reviewer = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
`

export const ReviewerAvatar = styled.div`
  width: 44px;
  height: 44px;
  border-radius: 50%;
  flex-shrink: 0;
  background: ${({ $hasImage }) => $hasImage ? 'transparent' : 'linear-gradient(135deg, #1d65d1, #6fa8ff)'};
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${({ theme }) => theme.colors.white};
  font-weight: 700;
  font-size: 18px;
  overflow: hidden;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`

export const ReviewerInfo = styled.div`
  strong {
    display: block;
    font-size: 15px;
    color: ${({ theme }) => theme.colors.gray900};

    ${media.md} {
      font-size: 14px;
    }
  }

  span {
    font-size: 13px;
    color: ${({ theme }) => theme.colors.gray600};

    ${media.md} {
      font-size: 12px;
    }
  }
`

export const pulse = keyframes`
  0%, 100% { opacity: 0.4; }
  50% { opacity: 0.8; }
`

export const SkeletonCard = styled.div`
  background: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.radii.md};
  padding: 36px 32px;
  border: 1px solid ${({ theme }) => theme.colors.gray100};

  ${media.md} {
    padding: 24px 20px;
  }
`

export const SkeletonLine = styled.div`
  height: ${({ $height }) => $height || '16px'};
  width: ${({ $width }) => $width || '100%'};
  background: ${({ theme }) => theme.colors.gray100};
  border-radius: 4px;
  margin-bottom: ${({ $mb }) => $mb || '12px'};
  animation: ${pulse} 1.5s ease-in-out infinite;
`

export const LiveBadge = styled.span`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  font-size: 10px;
  font-weight: 600;
  color: #22c55e;
  text-transform: uppercase;
  letter-spacing: 0.5px;
  
  &::before {
    content: '';
    width: 6px;
    height: 6px;
    background: #22c55e;
    border-radius: 50%;
    animation: ${pulse} 2s ease-in-out infinite;
  }
`

export const ViewAllLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  margin-top: 40px;
  font-size: 16px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.brandBlue};
  transition: color 0.2s;

  &:hover {
    color: ${({ theme }) => theme.colors.brandDark};
  }

  svg {
    width: 16px;
    height: 16px;
  }
`
