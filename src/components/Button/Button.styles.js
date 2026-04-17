import styled, { css } from 'styled-components'
import { media } from '@styles/theme'

export const ButtonBase = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-family: ${({ theme }) => theme.fonts.body};
  font-weight: 600;
  font-size: 16px;
  line-height: 24px;
  padding: 12px 20px;
  border-radius: ${({ theme }) => theme.radii.sm};
  border: 1px solid transparent;
  cursor: pointer;
  transition: ${({ theme }) => theme.transitions.default};
  white-space: nowrap;
  box-shadow: ${({ theme }) => theme.shadows.xs};
  text-decoration: none;

  ${media.md} {
    font-size: 14px;
    padding: 10px 16px;
  }

  ${({ $size }) => $size === 'lg' && css`
    padding: 16px 28px;
    font-size: 18px;
    border-radius: ${({ theme }) => theme.radii.md};

    ${media.md} {
      font-size: 15px;
      padding: 12px 20px;
    }
  `}

  ${({ $fullWidth }) => $fullWidth && css`
    width: 100%;
    justify-content: center;
  `}
`

export const PrimaryButton = styled(ButtonBase)`
  background: ${({ theme }) => theme.gradients.primary};
  color: ${({ theme }) => theme.colors.white};
  border-color: ${({ theme }) => theme.colors.brandBlue};

  &:hover {
    opacity: 0.9;
    transform: translateY(-1px);
    box-shadow: ${({ theme }) => theme.shadows.md};
  }
`

export const SecondaryWhiteButton = styled(ButtonBase)`
  background: ${({ theme }) => theme.colors.white};
  color: ${({ theme }) => theme.colors.gray700};
  border-color: ${({ theme }) => theme.colors.gray300};

  &:hover {
    background: ${({ theme }) => theme.colors.gray50};
    transform: translateY(-1px);
    box-shadow: ${({ theme }) => theme.shadows.md};
  }
`

export const OutlineWhiteButton = styled(ButtonBase)`
  background: transparent;
  color: ${({ theme }) => theme.colors.white};
  border-color: ${({ theme }) => theme.colors.white};

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    transform: translateY(-1px);
  }
`

export const ButtonIcon = styled.img`
  width: 20px;
  height: 20px;
  object-fit: contain;
`
