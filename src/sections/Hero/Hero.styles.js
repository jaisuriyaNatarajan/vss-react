import styled from 'styled-components'
import { media } from '@styles/theme'
import Container from '@components/Container'

export const HeroSection = styled.section`
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 68px 40px 95px;
  overflow: hidden;

  ${media.md} {
    padding: 90px 16px 50px;
    min-height: auto;
  }
`

export const HeroBg = styled.div`
  position: absolute;
  inset: 0;
  z-index: 0;
`

export const HeroBgImg = styled.img`
  width: 100%;
  height: 114.52%;
  object-fit: cover;
  position: absolute;
  top: 0;
  left: 0;
`

export const HeroOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.4);
`

export const HeroContent = styled(Container)`
  position: relative;
  z-index: 1;
  max-width: 1216px;
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 32px;
`

export const HeroTextGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 24px;
  align-items: center;
  max-width: 1024px;
  width: 100%;
`

export const HeroHeading = styled.h1`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 56px;
  color: ${({ theme }) => theme.colors.white};
  text-align: center;
  line-height: ${({ theme }) => theme.lineHeights.tight};
  letter-spacing: 0.5px;

  ${media.lg} {
    font-size: 44px;
  }

  ${media.md} {
    font-size: 28px;
    line-height: 1.2;
  }

  ${media.sm} {
    font-size: 24px;
  }
`

export const GradientText = styled.span`
  background: ${({ theme }) => theme.gradients.text};
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`

export const HeroSubGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: center;
`

export const HeroSubtitle = styled.p`
  font-size: 30px;
  font-weight: 600;
  line-height: 38px;
  color: ${({ theme }) => theme.colors.white};
  text-align: center;
  max-width: 768px;

  ${media.lg} {
    font-size: 24px;
    line-height: 32px;
  }

  ${media.md} {
    font-size: 16px;
    line-height: 24px;
  }

  ${media.sm} {
    font-size: 14px;
    line-height: 22px;
  }
`

export const HeroBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 4px;
  background: ${({ theme }) => theme.colors.gray50};
  padding: 4px 10px 4px 12px;
  border-radius: ${({ theme }) => theme.radii.lg};

  ${media.md} {
    padding: 3px 8px 3px 10px;
  }
`

export const BadgeIcon = styled.img`
  width: 12px;
  height: 12px;
  object-fit: contain;

  ${media.md} {
    width: 10px;
    height: 10px;
  }
`

export const BadgeText = styled.span`
  font-size: 16px;
  font-weight: 200;
  line-height: 28px;
  color: ${({ theme }) => theme.colors.brandBlue};

  ${media.md} {
    font-size: 12px;
    line-height: 20px;
  }
`

export const HeroActions = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;

  ${media.md} {
    flex-direction: column;
    width: 100%;
  }
`
