import styled from 'styled-components'
import { media } from '@styles/theme'
import Container from '@components/Container'

export const WhyTrustSection = styled.section`
  padding: 80px 0;
  background: ${({ theme }) => theme.colors.white};

  ${media.md} {
    padding: 60px 0;
  }
`

export const WhyTrustLayout = styled(Container)`
  display: flex;
  gap: 64px;
  align-items: center;
  justify-content: center;

  ${media.lg} {
    flex-direction: column;
    gap: 40px;
  }
`

export const WhyTrustContent = styled.div`
  flex: 0 0 556px;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  opacity: ${({ $visible }) => $visible ? 1 : 0};
  transform: translateY(${({ $visible }) => $visible ? 0 : '30px'});
  transition: opacity 0.6s ease, transform 0.6s ease;

  ${media.lg} {
    flex: unset;
    width: 100%;
  }
`

export const WhyTrustHeading = styled.h2`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 46px;
  font-weight: 600;
  line-height: 64px;
  letter-spacing: -0.92px;
  color: #181d27;
  margin-bottom: 24px;

  ${media.lg} {
    font-size: 36px;
    line-height: 48px;
  }

  ${media.md} {
    font-size: 24px;
    line-height: 34px;
    letter-spacing: -0.5px;
  }

  ${media.sm} {
    font-size: 22px;
    line-height: 30px;
  }
`

export const WhyTrustCard = styled.div`
  background: ${({ theme }) => theme.colors.brandBlue};
  border-radius: 24px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  width: 100%;

  ${media.md} {
    padding: 16px;
    gap: 10px;
    border-radius: 16px;
  }
`

export const TrustItem = styled.div`
  background: ${({ theme }) => theme.colors.white};
  border: 1px solid #e9eaeb;
  border-radius: 16px;
  padding: 8px 12px;
  display: flex;
  align-items: center;
  gap: 18px;

  ${media.md} {
    gap: 10px;
    padding: 6px 10px;
  }
`

export const TrustIconWrap = styled.div`
  width: 48px;
  height: 48px;
  background: ${({ theme }) => theme.colors.lightBlue};
  border: 8px solid ${({ theme }) => theme.colors.lightestBlue};
  border-radius: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;

  ${media.md} {
    width: 40px;
    height: 40px;
    border-width: 6px;
  }
`

export const TrustIconImg = styled.img`
  width: 20px;
  height: 20px;
  object-fit: contain;

  ${media.md} {
    width: 16px;
    height: 16px;
  }
`

export const TrustItemText = styled.div`
  flex: 1;
  min-width: 0;
`

export const TrustItemTitle = styled.p`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 18px;
  font-weight: 600;
  line-height: 28px;
  color: #181d27;

  ${media.lg} {
    font-size: 16px;
    line-height: 24px;
  }

  ${media.md} {
    font-size: 15px;
    line-height: 22px;
  }

  ${media.sm} {
    font-size: 14px;
    line-height: 20px;
  }
`

export const TrustItemDesc = styled.p`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;
  color: ${({ theme }) => theme.colors.gray600};
  margin-top: 2px;

  ${media.md} {
    font-size: 13px;
    line-height: 20px;
  }
`

export const WhyTrustImage = styled.div`
  flex: 1;
  min-width: 0;
  height: 690px;
  border-radius: 12px;
  overflow: hidden;
  opacity: ${({ $visible }) => $visible ? 1 : 0};
  transform: translateY(${({ $visible }) => $visible ? 0 : '30px'});
  transition: opacity 0.6s ease, transform 0.6s ease;
  transition-delay: 200ms;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  ${media.lg} {
    height: 450px;
    width: 100%;
  }

  ${media.md} {
    height: 280px;
  }

  ${media.sm} {
    height: 220px;
  }
`
