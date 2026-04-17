import styled from 'styled-components'
import { media } from '@styles/theme'

export const ContactSection = styled.section`
  padding: 80px 0;
  background: ${({ theme }) => theme.colors.white};

  ${media.md} {
    padding: 60px 0;
  }
`

export const ContactHeader = styled.div`
  text-align: center;
  margin-bottom: 48px;
  opacity: ${({ $visible }) => $visible ? 1 : 0};
  transform: translateY(${({ $visible }) => $visible ? 0 : '30px'});
  transition: opacity 0.6s ease, transform 0.6s ease;

  ${media.md} {
    margin-bottom: 28px;
  }
`

export const ContactTag = styled.span`
  display: inline-block;
  font-size: 16px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.brandBlue};
  margin-bottom: 8px;

  ${media.md} {
    font-size: 14px;
  }
`

export const ContactHeading = styled.h2`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 48px;
  font-weight: 600;
  line-height: 60px;
  letter-spacing: -2px;
  color: #181d27;
  margin-bottom: 12px;

  ${media.lg} {
    font-size: 36px;
    line-height: 48px;
  }

  ${media.md} {
    font-size: 26px;
    line-height: 34px;
    letter-spacing: -0.5px;
  }

  ${media.sm} {
    font-size: 22px;
    line-height: 30px;
  }
`

export const ContactDesc = styled.p`
  font-size: 20px;
  font-weight: 400;
  line-height: 30px;
  color: ${({ theme }) => theme.colors.gray600};

  ${media.md} {
    font-size: 15px;
    line-height: 24px;
  }
`

export const ContactLayout = styled.div`
  display: flex;
  gap: 48px;
  align-items: stretch;

  ${media.lg} {
    flex-direction: column;
    gap: 40px;
  }
`

export const ContactMap = styled.div`
  flex: 1 1 55%;
  min-height: 440px;
  border-radius: 12px;
  overflow: hidden;
  box-shadow: ${({ theme }) => theme.shadows.md};
  opacity: ${({ $visible }) => $visible ? 1 : 0};
  transform: translateY(${({ $visible }) => $visible ? 0 : '30px'});
  transition: opacity 0.6s ease, transform 0.6s ease;

  iframe {
    display: block;
  }

  ${media.lg} {
    flex: unset;
    width: 100%;
    height: 400px;
  }

  ${media.md} {
    min-height: 260px;
  }

  ${media.sm} {
    min-height: 220px;
  }
`

export const ContactDetails = styled.div`
  flex: 1 1 45%;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 24px;
  opacity: ${({ $visible }) => $visible ? 1 : 0};
  transform: translateY(${({ $visible }) => $visible ? 0 : '30px'});
  transition: opacity 0.6s ease, transform 0.6s ease;
  transition-delay: 100ms;
`

export const ContactInfoList = styled.div`
  display: flex;
  flex-direction: column;
  gap: 20px;

  ${media.md} {
    gap: 14px;
  }
`

export const ContactInfoItem = styled.div`
  display: flex;
  gap: 14px;
  align-items: flex-start;
`

export const ContactInfoIcon = styled.div`
  font-size: 24px;
  flex-shrink: 0;
  width: 40px;
  height: 40px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: ${({ theme }) => theme.colors.lightestBlue};
  border-radius: 50%;

  ${media.md} {
    width: 36px;
    height: 36px;
    font-size: 18px;
  }
`

export const ContactInfoText = styled.div`
  h4 {
    font-family: ${({ theme }) => theme.fonts.body};
    font-size: 16px;
    font-weight: 600;
    line-height: 24px;
    color: #181d27;
    margin-bottom: 4px;

    ${media.md} {
      font-size: 14px;
    }
  }

  p {
    font-size: 16px;
    line-height: 24px;
    color: ${({ theme }) => theme.colors.gray600};

    ${media.md} {
      font-size: 14px;
      line-height: 22px;
    }
  }

  a {
    color: ${({ theme }) => theme.colors.brandBlue};
    font-weight: 500;
    transition: color 0.2s;

    &:hover {
      color: ${({ theme }) => theme.colors.brandDark};
    }
  }
`

export const ContactMapCode = styled.span`
  font-size: 13px;
  color: #717680;
  display: block;
  margin-top: 4px;
`

export const ContactCtaBtns = styled.div`
  display: flex;
  gap: 16px;
  flex-wrap: wrap;
  margin-top: 8px;

  ${media.md} {
    flex-direction: column;
  }
`
