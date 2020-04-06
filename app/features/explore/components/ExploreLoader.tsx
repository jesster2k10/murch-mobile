import React from 'react'
import {ActivityIndicator} from 'react-native'
import styled from 'styled-components/native'

const ExploreLoader = () => {
  return (
    <Container>
      <ActivityIndicator />
    </Container>
  )
}

const Container = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
`

export default ExploreLoader
