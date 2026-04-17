import styled from 'styled-components'
import { media } from '@styles/theme'
import Container from '@components/Container'

export const StatsBar = styled.section`
  background: ${({ theme }) => theme.colors.white};
  padding: 40px 0;
  border-bottom: 1px solid ${({ theme }) => theme.colors.gray100};

  ${media.md} {
    padding: 24px 0;
  }
`

export const StatsGrid = styled(Container)`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0;
  flex-wrap: wrap;
`

export const StatItem = styled.div`
  text-align: center;
  padding: 20px 60px;

  ${media.md} {
    padding: 16px 20px;
  }

  ${media.sm} {
    padding: 12px 16px;
  }
`

export const StatNumber = styled.span`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 48px;
  color: ${({ theme }) => theme.colors.brandBlue};
  line-height: 1;

  ${media.lg} {
    font-size: 40px;
  }

  ${media.md} {
    font-size: 32px;
  }

  ${media.sm} {
    font-size: 28px;
  }
`

export const StatPlus = styled.span`
  font-family: ${({ theme }) => theme.fonts.heading};
  font-size: 32px;
  color: ${({ theme }) => theme.colors.brandDark};

  ${media.lg} {
    font-size: 26px;
  }

  ${media.md} {
    font-size: 20px;
  }

  ${media.sm} {
    font-size: 18px;
  }
`

export const StatLabel = styled.p`
  font-size: 14px;
  color: ${({ theme }) => theme.colors.gray600};
  margin-top: 4px;
  font-weight: 500;

  ${media.md} {
    font-size: 12px;
  }

  ${media.sm} {
    font-size: 11px;
  }
`

export const StatDivider = styled.div`
  width: 1px;
  height: 60px;
  background: ${({ theme }) => theme.colors.gray300};

  ${media.md} {
    display: none;
  }
`
