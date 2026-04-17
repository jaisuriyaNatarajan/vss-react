import styled from 'styled-components'
import { media } from '@styles/theme'
import Container from '@components/Container'

export const ServicesSection = styled.section`
  padding: 100px 0;
  background: ${({ theme }) => theme.colors.gray50};

  ${media.md} {
    padding: 60px 0;
  }
`

export const ServicesLayout = styled(Container)`
  display: flex;
  gap: 73px;
  align-items: flex-start;

  ${media.xl} {
    gap: 40px;
  }

  ${media.lg} {
    flex-direction: column;
    gap: 48px;
  }
`

export const ServicesTextCol = styled.div`
  flex: 0 0 483px;
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding: 32px 0;
  opacity: ${({ $visible }) => $visible ? 1 : 0};
  transform: translateY(${({ $visible }) => $visible ? 0 : '30px'});
  transition: opacity 0.6s ease, transform 0.6s ease;

  ${media.lg} {
    flex: unset;
    width: 100%;
    padding: 0;
  }
`

export const ServicesHeading = styled.h2`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 38px;
  line-height: 54px;
  color: #181d27;
  max-width: 457px;

  ${media.md} {
    font-size: 24px;
    line-height: 32px;
  }

  ${media.sm} {
    font-size: 22px;
    line-height: 30px;
  }
`

export const ServicesSubheading = styled.p`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 30px;
  font-weight: 400;
  line-height: 50px;
  color: #181d27;

  ${media.md} {
    font-size: 18px;
    line-height: 28px;
  }

  ${media.sm} {
    font-size: 16px;
    line-height: 26px;
  }
`

export const ServicesChecklist = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 20px;
  padding-left: 16px;
`

export const CheckItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 12px;
`

export const CheckIcon = styled.span`
  flex-shrink: 0;
  width: 28px;
  height: 28px;
  background: ${({ theme }) => theme.colors.lightBlue};
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;

  img {
    width: 14px;
    height: 14px;
    object-fit: contain;
  }
`

export const CheckLabel = styled.span`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 18px;
  font-weight: 400;
  line-height: 28px;
  color: ${({ theme }) => theme.colors.gray600};

  ${media.md} {
    font-size: 15px;
    line-height: 24px;
  }
`

export const ServicesFooterText = styled.p`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 20px;
  font-weight: 400;
  line-height: 50px;
  color: #181d27;

  ${media.md} {
    font-size: 16px;
    line-height: 28px;
  }
`

export const ServicesCardsGrid = styled.div`
  flex: 1 1 0;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  padding: 24px;

  ${media.lg} {
    padding: 0;
  }

  ${media.md} {
    grid-template-columns: 1fr;
  }
`

export const ServiceCard = styled.div`
  background: rgba(255, 255, 255, 0.5);
  border: 1px solid #d5d5d5;
  border-radius: 12px;
  padding: 12px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  transition: ${({ theme }) => theme.transitions.default};
  cursor: pointer;
  opacity: ${({ $visible }) => $visible ? 1 : 0};
  transform: translateY(${({ $visible }) => $visible ? 0 : '30px'});
  transition-delay: ${({ $delay }) => $delay}ms;

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${({ theme }) => theme.shadows.lg};
    background: rgba(255, 255, 255, 0.85);
  }
`

export const ServiceCardImg = styled.div`
  width: 100%;
  aspect-ratio: 288 / 162;
  border-radius: 8px;
  overflow: hidden;

  img {
    width: 100%;
    height: 160%;
    object-fit: cover;
    object-position: top;
  }
`

export const ServiceCardBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
  padding: 0 4px;
`

export const ServiceCardTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 20px;
  font-weight: 600;
  line-height: 30px;
  color: #181d27;

  ${media.md} {
    font-size: 18px;
    line-height: 26px;
  }
`

export const ServiceCardList = styled.ul`
  list-style: disc;
  padding-left: 24px;
  display: flex;
  flex-direction: column;
  gap: 0;
`

export const ServiceCardListItem = styled.li`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 16px;
  font-weight: 400;
  line-height: 24px;
  color: ${({ theme }) => theme.colors.gray600};

  ${media.md} {
    font-size: 14px;
    line-height: 22px;
  }
`

export const ServiceCardHighlight = styled.p`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 16px;
  font-weight: 700;
  line-height: 24px;
  color: ${({ theme }) => theme.colors.gray600};
  margin-top: 4px;

  ${media.md} {
    font-size: 14px;
  }
`
