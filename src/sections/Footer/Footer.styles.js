import styled from 'styled-components'
import { media } from '@styles/theme'
import Container from '@components/Container'

export const FooterSection = styled.footer`
  background: ${({ theme }) => theme.colors.white};
  padding: 0;
`

export const FooterInner = styled(Container)`
  display: flex;
  flex-direction: column;
  gap: 32px;
  padding: 48px 32px 32px;
  max-width: 1280px;
  margin: 0 auto;

  ${media.md} {
    padding: 32px 16px 24px;
    gap: 24px;
  }
`

export const FooterTop = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 40px;
  flex-wrap: wrap;

  ${media.md} {
    flex-direction: column;
    gap: 20px;
  }
`

export const FooterBrand = styled.div`
  p {
    font-size: 16px;
    color: ${({ theme }) => theme.colors.gray600};
    line-height: 24px;
    margin-top: 12px;
    max-width: 360px;

    ${media.md} {
      font-size: 14px;
    }
  }
`

export const FooterLogo = styled.a`
  display: inline-flex;
  align-items: center;
`

export const FooterLogoImg = styled.img`
  height: 48px;
  width: auto;
  object-fit: contain;

  ${media.md} {
    height: 36px;
  }
`

export const FooterLinks = styled.nav`
  display: flex;
  gap: 32px;
  flex-wrap: wrap;

  ${media.md} {
    gap: 16px;
  }
`

export const FooterLink = styled.a`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 16px;
  font-weight: 600;
  line-height: 24px;
  color: ${({ theme }) => theme.colors.gray600};
  transition: color 0.2s;

  &:hover {
    color: ${({ theme }) => theme.colors.brandBlue};
  }

  ${media.md} {
    font-size: 14px;
  }
`

export const FooterDivider = styled.div`
  height: 1px;
  background: #e9eaeb;
  width: 100%;
`

export const FooterBottom = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 24px;
  flex-wrap: wrap;

  p {
    font-size: 16px;
    color: #717680;
    line-height: 24px;

    ${media.md} {
      font-size: 13px;
    }
  }

  ${media.md} {
    flex-direction: column;
    text-align: center;
    gap: 16px;
  }
`

export const FooterLegal = styled.div`
  display: flex;
  gap: 16px;
`

export const FooterLegalLink = styled.a`
  font-size: 16px;
  color: #717680;
  line-height: 24px;
  transition: color 0.2s;

  &:hover {
    color: ${({ theme }) => theme.colors.brandBlue};
  }

  ${media.md} {
    font-size: 13px;
  }
`
