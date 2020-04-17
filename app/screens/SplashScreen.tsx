/* eslint-disable global-require */
import React from 'react'
import styled from 'styled-components/native'
import {useColorScheme} from 'react-native-appearance'
import {darkColors, colors} from 'theme'

const SplashScreen = () => {
  const scheme = useColorScheme()
  const backgroundColor =
    scheme === 'dark' ? darkColors.background : colors.background
  return (
    <Container style={{backgroundColor}}>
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
