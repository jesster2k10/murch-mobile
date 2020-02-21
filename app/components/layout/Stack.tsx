import styled from 'styled-components/native'

interface StackProps {
  justify?:
    | 'flex-start'
    | 'flex-end'
    | 'center'
    | 'space-around'
    | 'space-between'
    | 'space-evenly'
  align?: 'flex-start' | 'flex-end' | 'center'
}

export const HStack = styled.View<StackProps>`
  flex-direction: row;
  justify-content: ${({justify = 'flex-start'}) => justify};
  align-items: ${({align = 'flex-start'}) => align};
`

export const VStack = styled.View<StackProps>`
  flex-direction: column;
  justify-content: ${({justify = 'flex-start'}) => justify};
  align-items: ${({align = 'flex-start'}) => align};
`
