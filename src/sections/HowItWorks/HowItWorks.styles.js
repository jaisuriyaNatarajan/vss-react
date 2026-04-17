import styled from 'styled-components'
import { media } from '@styles/theme'

export const HowItWorksSection = styled.section`
  background: ${({ theme }) => theme.gradients.blue};
  padding: 32px 0;

  ${media.md} {
    padding: 24px 0;
  }
`

export const HiwInner = styled.div`
  max-width: 1246px;
  margin: 0 auto;
  padding: 32px 40px;
  display: flex;
  flex-direction: column;
  gap: 32px;
  align-items: center;

  ${media.md} {
    padding: 24px 16px;
  }
`

export const HiwHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  align-items: center;
  text-align: center;
  color: ${({ theme }) => theme.colors.white};
`

export const HiwTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 38px;
  line-height: 54px;
  color: ${({ theme }) => theme.colors.white};

  ${media.lg} {
    font-size: 30px;
    line-height: 42px;
  }

  ${media.md} {
    font-size: 22px;
    line-height: 30px;
  }

  ${media.sm} {
    font-size: 20px;
    line-height: 28px;
  }
`

export const HiwSubtitle = styled.p`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 28px;
  font-weight: 400;
  line-height: 43px;
  color: ${({ theme }) => theme.colors.white};

  ${media.lg} {
    font-size: 22px;
    line-height: 34px;
  }

  ${media.md} {
    font-size: 15px;
    line-height: 24px;
  }

  ${media.sm} {
    font-size: 14px;
    line-height: 22px;
  }
`

export const HiwCards = styled.div`
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 24px;
  width: 100%;

  ${media.lg} {
    grid-template-columns: repeat(2, 1fr);
  }

  ${media.md} {
    grid-template-columns: 1fr;
  }
`

export const HiwCard = styled.div`
  background: ${({ theme }) => theme.colors.white};
  border: 1px solid #d5d5d5;
  border-radius: 24px;
  padding: 24px;
  display: flex;
  flex-direction: column;
  gap: 24px;
  transition: ${({ theme }) => theme.transitions.default};
  opacity: ${({ $visible }) => $visible ? 1 : 0};
  transform: translateY(${({ $visible }) => $visible ? 0 : '30px'});
  transition-delay: ${({ $delay }) => $delay}ms;

  &:hover {
    transform: translateY(-4px);
    box-shadow: ${({ theme }) => theme.shadows.lg};
  }

  ${media.md} {
    padding: 20px;
    gap: 16px;
    border-radius: 16px;
  }
`

export const HiwIconWrap = styled.div`
  width: 48px;
  height: 48px;
  background: ${({ theme }) => theme.colors.lightBlue};
  border: 8px solid ${({ theme }) => theme.colors.lightBlue2};
  border-radius: 28px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
`

export const HiwIconImg = styled.img`
  width: 24px;
  height: 24px;
  object-fit: contain;
`

export const HiwCardBody = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`

export const HiwCardTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 20px;
  font-weight: 600;
  line-height: 30px;
  color: #000000;

  ${media.lg} {
    font-size: 18px;
    line-height: 26px;
  }

  ${media.md} {
    font-size: 17px;
    line-height: 24px;
  }
`

export const HiwCardIntro = styled.p`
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

export const HiwCardList = styled.ul`
  list-style: disc;
  padding-left: 24px;
  display: flex;
  flex-direction: column;
`

export const HiwCardListItem = styled.li`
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
