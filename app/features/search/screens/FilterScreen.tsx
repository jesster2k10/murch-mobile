import React from 'react'
import {BottomCard, Text} from 'components'
import styled from 'styled-components/native'

const FilterScreen = () => {
  return (
    <Container>
      <BottomCard>
        <Text>Hi</Text>
      </BottomCard>
    </Container>
  )
}

const Container = styled.View`
  height: ${({theme}) => theme.screenHeight}px;
  justify-content: flex-end;
  background-color: transparent;
`

export default FilterScreen
