import styled from 'styled-components'
import { media } from '@styles/theme'

export const NavbarWrap = styled.div`
  position: fixed;
  top: 16px;
  left: 50%;
  transform: translateX(-50%);
  z-index: 1000;
  width: calc(100% - 64px);
  max-width: 1280px;
  transition: top 0.3s;

  ${media.md} {
    width: calc(100% - 24px);
    top: 8px;
  }
`

export const NavbarPill = styled.nav`
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: ${({ theme }) => theme.colors.white};
  border-radius: 32px;
  padding: 12px 32px;
  box-shadow: ${({ theme, $scrolled }) => $scrolled ? theme.shadows.lg : theme.shadows.md};

  ${media.md} {
    padding: 8px 14px;
    border-radius: 20px;
  }
`

export const NavbarContent = styled.div`
  display: flex;
  align-items: center;
  gap: 32px;
`

export const NavbarLogo = styled.a`
  flex-shrink: 0;
  display: flex;
  align-items: center;
`

export const NavbarLogoImg = styled.img`
  height: 48px;
  width: auto;
  object-fit: contain;

  ${media.md} {
    height: 36px;
  }
`

export const NavLinks = styled.ul`
  display: flex;
  gap: 20px;
  list-style: none;

  ${media.md} {
    display: ${({ $open }) => $open ? 'flex' : 'none'};
    flex-direction: column;
    position: absolute;
    top: calc(100% + 12px);
    left: 0;
    right: 0;
    background: ${({ theme }) => theme.colors.white};
    padding: 20px;
    border-radius: 16px;
    gap: 16px;
    box-shadow: ${({ theme }) => theme.shadows.lg};
    z-index: 999;
  }
`

export const NavLink = styled.a`
  font-family: ${({ theme }) => theme.fonts.body};
  font-weight: 600;
  font-size: 16px;
  line-height: 24px;
  color: ${({ theme, $active }) => $active ? theme.colors.brandBlue : '#535862'};
  transition: color 0.2s;
  white-space: nowrap;

  &:hover {
    color: ${({ theme }) => theme.colors.brandBlue};
  }

  ${media.md} {
    font-size: 15px;
  }
`

export const NavbarActions = styled.div`
  display: flex;
  gap: 12px;
  align-items: center;

  ${media.md} {
    display: none;
  }
`

export const Hamburger = styled.button`
  display: none;
  flex-direction: column;
  gap: 5px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 4px;

  ${media.md} {
    display: flex;
  }
`

export const HamburgerLine = styled.span`
  display: block;
  width: 24px;
  height: 2px;
  background: ${({ theme }) => theme.colors.gray700};
  border-radius: 2px;
  transition: ${({ theme }) => theme.transitions.default};

  &:nth-child(1) {
    transform: ${({ $open }) => $open ? 'rotate(45deg) translate(5px, 5px)' : 'none'};
  }

  &:nth-child(2) {
    opacity: ${({ $open }) => $open ? 0 : 1};
  }

  &:nth-child(3) {
    transform: ${({ $open }) => $open ? 'rotate(-45deg) translate(5px, -5px)' : 'none'};
  }
`
