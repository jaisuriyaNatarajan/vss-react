import styled from 'styled-components'
import { media } from '@styles/theme'

const Container = styled.div`
  max-width: ${({ theme }) => theme.spacing.container};
  margin: 0 auto;
  padding: 0 ${({ theme }) => theme.spacing.containerPadding};

  ${media.md} {
    padding: 0 ${({ theme }) => theme.spacing.containerPaddingMobile};
  }
`

export default Container
