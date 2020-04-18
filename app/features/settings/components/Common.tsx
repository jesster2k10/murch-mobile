import styled from 'styled-components/native'

export const Container = styled.View<any>`
  flex: 1;
  ${({scheme, theme}) =>
    scheme === 'dark' && ` background-color: ${theme.darkbackgroundLight};`}
`

export const Section = styled.View<{first?: boolean}>`
  margin-bottom: 15;
  background-color: ${({theme}) => theme.background};
  ${({first = false, theme}) => !first && theme.borderTop}
`
