import styled from 'styled-components/native'

const Uppercase = styled.Text`
  ${({theme}) => theme.fontStyles.captionUppercase as any}
`

export default Uppercase
