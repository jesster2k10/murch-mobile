/* eslint-disable global-require */
import React from 'react'
import {Platform, View} from 'react-native'
import styled from 'styled-components/native'
import {Body, Small, Button, Icon} from 'components'
import {useNavigation} from '@react-navigation/native'
import routes from 'navigation/routes'

const slides = [
  {
    image: require('assets/images/streetwear-sky.jpg'),
  },
  {
    image: require('assets/images/streetwear-graffiti.jpg'),
  },
  {
    image: require('assets/images/streetwear-studio.jpg'),
  },
]

const LandingScreen = () => {
  // const {screenWidth} = useTheme()
  const {navigate} = useNavigation()
  const slide = slides[0]
  const skipToExplore = () => {
    navigate('Root', {
      screen: routes.main.tabs,
    })
  }

  const goToOtherOptions = () => {
    navigate(routes.auth.registerOptions)
  }

  return (
    <Container>
      <Hero source={slide.image} />
      <Overlay>
        <SafeArea>
          <Header>
            <View />
            <Button
              buttonTheme="clear"
              icon={<Icon type="feather" icon="arrow-right" />}
              iconPosition="right"
              iconLayout="default"
              onPress={skipToExplore}>
              Skip
            </Button>
          </Header>
        </SafeArea>
        <Main>
          <Title>Murch</Title>
          <Message>Discover fashion in your pocket</Message>
        </Main>
        <Footer>
          {Platform.OS === 'ios' && (
            <>
              <Button icon={<Icon type="fa" icon="apple" />} width="100%">
                Continue with Apple
              </Button>
              <OtherButton buttonTheme="clear" onPress={goToOtherOptions}>
                See other options
              </OtherButton>
            </>
          )}
        </Footer>
      </Overlay>
    </Container>
  )
}

const Container = styled.View`
  flex: 1;
`

const Hero = styled.Image`
  flex: 1;
  width: 100%;
  height: 100%;
`

const Overlay = styled.View`
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  z-index: 50;
  justify-content: center;
  align-items: center;
  background-color: rgba(0, 0, 0, 0.3);
  justify-content: space-between;
  padding-bottom: ${({theme}) => theme.ifIphoneX(10, 0)};
`

const SafeArea = styled.SafeAreaView`
  width: 100%;
`

const Header = styled.View`
  flex-direction: row;
  justify-content: space-between;
  padding: 0 ${({theme}) => theme.containerPadding}px;
`

const Main = styled.View`
  text-align: center;
  align-items: center;
`

const Footer = styled.View`
  align-items: center;
  flex-direction: column;
  padding-bottom: ${({theme}) => theme.ifIphoneX(15, 0)};
  padding-left: 15px;
  padding-right: 15px;
  width: 100%;
`

const Title = styled(Body)`
  font-family: ${({theme}) => theme.fonts.medium};
  color: white;
  text-transform: uppercase;
`

const Message = styled(Small)`
  font-size: ${({theme}) => theme.rfs(10)};
  color: white;
`

const OtherButton = styled(Button)`
  width: 100%;
  margin-top: 5px;
  margin-bottom: 15px;
`

export default LandingScreen
