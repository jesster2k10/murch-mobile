import styled from 'styled-components/native'

export const Spaced = styled.View<{spacing?: number}>`
  margin: ${(props) => (props.spacing ? `${props.spacing}px` : '10px')} 0;
`
