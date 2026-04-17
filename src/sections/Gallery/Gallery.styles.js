import styled from 'styled-components'
import { media } from '@styles/theme'

export const GallerySection = styled.section`
  background: ${({ theme }) => theme.colors.white};
  padding: 32px 0;

  ${media.md} {
    padding: 24px 0;
  }
`

export const GalleryInner = styled.div`
  max-width: 1288px;
  margin: 0 auto;
  padding: 32px 40px;
  display: flex;
  flex-direction: column;
  gap: 32px;
  align-items: center;

  ${media.md} {
    padding: 24px 16px;
    gap: 20px;
  }
`

export const GalleryTitle = styled.h2`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 38px;
  line-height: 54px;
  color: #000;
  text-align: center;

  ${media.md} {
    font-size: 24px;
    line-height: 34px;
  }

  ${media.sm} {
    font-size: 22px;
  }
`

export const GalleryRow = styled.div`
  display: flex;
  gap: 40px;
  width: 100%;

  ${media.lg} {
    gap: 16px;
  }

  ${media.md} {
    flex-wrap: wrap;
    gap: 10px;
  }
`

export const GalleryItem = styled.div`
  flex: 1;
  height: 377px;
  position: relative;
  overflow: hidden;
  border-radius: 8px;
  opacity: ${({ $visible }) => $visible ? 1 : 0};
  transform: translateY(${({ $visible }) => $visible ? 0 : '30px'});
  transition: opacity 0.6s ease, transform 0.6s ease;
  transition-delay: ${({ $delay }) => $delay}ms;

  ${media.lg} {
    height: 260px;
  }

  ${media.md} {
    flex: 1 1 calc(50% - 5px);
    height: 160px;
  }

  ${media.sm} {
    height: 130px;
  }

  img {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    object-fit: cover;
    transition: transform 0.4s ease;
  }

  &:hover img {
    transform: scale(1.05);
  }
`

export const GalleryOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: rgba(0, 0, 0, 0.6);
  transition: background 0.3s;

  ${GalleryItem}:hover & {
    background: rgba(0, 0, 0, 0.35);
  }
`

export const GalleryLabel = styled.span`
  position: absolute;
  bottom: 16px;
  left: 16px;
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 14px;
  font-weight: 600;
  color: ${({ theme }) => theme.colors.white};
  background: ${({ $isAfter }) => $isAfter ? 'rgba(29,101,209,0.85)' : 'rgba(0,0,0,0.55)'};
  padding: 4px 14px;
  border-radius: 20px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  z-index: 2;

  ${media.md} {
    font-size: 11px;
    padding: 3px 10px;
    bottom: 10px;
    left: 10px;
  }
`

// ==========================================
// LIGHTBOX / MODAL STYLES
// ==========================================

export const LightboxOverlay = styled.div`
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.95);
  backdrop-filter: blur(10px);
  z-index: 9999;
  display: flex;
  flex-direction: column;
  opacity: ${({ $isOpen }) => ($isOpen ? 1 : 0)};
  visibility: ${({ $isOpen }) => ($isOpen ? 'visible' : 'hidden')};
  transition: opacity 0.3s ease, visibility 0.3s ease;
`

export const LightboxHeader = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  color: white;

  ${media.md} {
    padding: 12px 16px;
  }
`

export const LightboxTitle = styled.h3`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 16px;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.9);
  letter-spacing: 0.3px;
  margin: 0;

  ${media.md} {
    font-size: 14px;
  }
`

export const LightboxCounter = styled.span`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 14px;
  color: rgba(255, 255, 255, 0.7);

  ${media.md} {
    font-size: 12px;
  }
`

export const LightboxClose = styled.button`
  background: rgba(255, 255, 255, 0.1);
  border: none;
  color: white;
  width: 44px;
  height: 44px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  font-size: 24px;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
    transform: scale(1.1);
  }

  ${media.md} {
    width: 36px;
    height: 36px;
    font-size: 20px;
  }
`

export const LightboxMain = styled.div`
  flex: 1;
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
  padding: 0 80px;
  overflow: hidden;

  ${media.md} {
    padding: 0 50px;
  }

  ${media.sm} {
    padding: 0 40px;
  }
`

export const LightboxImageWrapper = styled.div`
  position: relative;
  max-width: 90%;
  max-height: 70vh;
  display: flex;
  align-items: center;
  justify-content: center;

  img {
    max-width: 100%;
    max-height: 70vh;
    object-fit: contain;
    border-radius: 12px;
    box-shadow: 0 25px 80px rgba(0, 0, 0, 0.5);
    transform: ${({ $direction }) => 
      $direction === 'next' ? 'translateX(100px)' : 
      $direction === 'prev' ? 'translateX(-100px)' : 'translateX(0)'};
    opacity: ${({ $isAnimating }) => ($isAnimating ? 0 : 1)};
    transition: transform 0.3s ease, opacity 0.3s ease;
  }

  ${media.md} {
    max-width: 95%;
    max-height: 60vh;

    img {
      max-height: 60vh;
      border-radius: 8px;
    }
  }
`

export const LightboxImageLabel = styled.div`
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  gap: 12px;
  align-items: center;

  ${media.md} {
    bottom: 12px;
    gap: 8px;
  }
`

export const LightboxBadge = styled.span`
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 13px;
  font-weight: 600;
  color: white;
  background: ${({ $isAfter }) => ($isAfter ? 'rgba(29,101,209,0.9)' : 'rgba(0,0,0,0.7)')};
  padding: 6px 16px;
  border-radius: 20px;
  letter-spacing: 0.5px;
  text-transform: uppercase;
  backdrop-filter: blur(4px);

  ${media.md} {
    font-size: 11px;
    padding: 4px 12px;
  }
`

export const LightboxNav = styled.button`
  position: absolute;
  top: 50%;
  transform: translateY(-50%);
  ${({ $direction }) => ($direction === 'prev' ? 'left: 16px;' : 'right: 16px;')}
  background: rgba(255, 255, 255, 0.1);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: white;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.2s ease;
  font-size: 24px;
  z-index: 10;

  &:hover {
    background: rgba(255, 255, 255, 0.2);
    border-color: rgba(255, 255, 255, 0.4);
    transform: translateY(-50%) scale(1.1);
  }

  &:disabled {
    opacity: 0.3;
    cursor: not-allowed;
    &:hover {
      transform: translateY(-50%);
      background: rgba(255, 255, 255, 0.1);
    }
  }

  ${media.md} {
    width: 40px;
    height: 40px;
    font-size: 18px;
    ${({ $direction }) => ($direction === 'prev' ? 'left: 8px;' : 'right: 8px;')}
  }
`

export const LightboxThumbnails = styled.div`
  padding: 20px;
  display: flex;
  justify-content: center;
  gap: 12px;
  overflow-x: auto;
  scrollbar-width: none;
  -ms-overflow-style: none;

  &::-webkit-scrollbar {
    display: none;
  }

  ${media.md} {
    padding: 16px;
    gap: 8px;
  }
`

export const LightboxThumb = styled.button`
  flex-shrink: 0;
  width: 72px;
  height: 52px;
  border: 2px solid ${({ $isActive }) => ($isActive ? '#1D65D1' : 'transparent')};
  border-radius: 8px;
  overflow: hidden;
  cursor: pointer;
  padding: 0;
  background: transparent;
  opacity: ${({ $isActive }) => ($isActive ? 1 : 0.5)};
  transition: all 0.2s ease;
  position: relative;

  &:hover {
    opacity: 1;
    border-color: ${({ $isActive }) => ($isActive ? '#1D65D1' : 'rgba(255,255,255,0.5)')};
  }

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  ${media.md} {
    width: 56px;
    height: 40px;
    border-radius: 6px;
  }
`

export const ThumbOverlay = styled.div`
  position: absolute;
  inset: 0;
  background: ${({ $dark }) => ($dark ? 'rgba(0,0,0,0.4)' : 'transparent')};
`

export const ViewAllButton = styled.button`
  margin-top: 8px;
  background: transparent;
  border: 2px solid ${({ theme }) => theme.colors.primary};
  color: ${({ theme }) => theme.colors.primary};
  font-family: ${({ theme }) => theme.fonts.body};
  font-size: 16px;
  font-weight: 600;
  padding: 12px 32px;
  border-radius: 30px;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 8px;

  &:hover {
    background: rgba(29, 101, 209, 0.1);
    color: ${({ theme }) => theme.colors.primary};
    border-color: ${({ theme }) => theme.colors.primary};
    transform: translateY(-2px);
    box-shadow: 0 8px 20px rgba(29, 101, 209, 0.2);
  }

  ${media.md} {
    font-size: 14px;
    padding: 10px 24px;
  }
`
