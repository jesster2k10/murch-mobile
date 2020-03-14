/* eslint-disable global-require */
import React from 'react'
import styled from 'styled-components/native'

const SplashScreen = () => {
  return (
    <Container>
      <Logo source={require('assets/images/logo-large.png')} />
    </Container>
  )
}

const Container = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
`

const Logo = styled.Image`
  width: 113px;
  height: 65px;
`

export default SplashScreen
