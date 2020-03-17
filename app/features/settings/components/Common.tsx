import styled from 'styled-components/native'

export const Container = styled.View`
  flex: 1;
`

export const Section = styled.View<{first?: boolean}>`
  margin-bottom: 15;
  background-color: white;
  ${({first = false, theme}) => !first && theme.borderTop}
`
