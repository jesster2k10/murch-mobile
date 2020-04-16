import React, {memo} from 'react'
import {Text} from 'react-native'
import {useNavigation} from '@react-navigation/native'
import {
  NavigationButtons,
  NavigationButton,
  Container,
  Heading,
  InfiniteTypist,
  Body,
  Row,
  Icon,
  Button,
} from 'components'
import {fonts} from 'theme'
import styled from 'styled-components/native'
import routes from 'navigation/routes'

const StartSellingScreen = memo(() => {
  const {setOptions, navigate} = useNavigation()
  setOptions({
    headerLeft: () => (
      <NavigationButtons>
        <NavigationButton type="close" />
      </NavigationButtons>
    ),
  })
  const words = [
    'Your Wardrobe',
    'Your Clothes',
    'Your Shoes',
    'Your Sweatshirts',
    'Your Hoodies',
    'Your Electronics',
    'Your Creations',
    'Your Style',
    'Your Phone',
    'Your Accessories',
    'Your Hats',
    'Your Brand',
    'Your Image',
  ].sort(() => 0.5 - Math.random())

  return (
    <Page>
      <Header>
        <Title>
          Sell{' '}
          <Words>
            {words.map((word) => (
              <Text>
                <Text>{word}</Text>
                <Words.Backspace delay={2500} count={word.length} />
              </Text>
            ))}
          </Words>
        </Title>
        <Message>
          Join a creative marketplace with thousands of other buyers and
          sellers, around the world, shopping for fashion.
        </Message>
      </Header>
      <Main>
        <Row
          title="Low fees"
          message="Only 8% fees per sale"
          image={<Icon type="md-community" icon="coins" />}
          titleStyle={fonts.medium}
        />
        <Row
          title="Advanced Tools"
          message="Detailed analytics and custom dashboards"
          image={<Icon type="entypo" icon="tools" />}
          titleStyle={fonts.medium}
        />
        <Row
          title="Direct Payment"
          message="Get paid directly into you bank account"
          image={<Icon type="md-community" icon="bank" />}
          titleStyle={fonts.medium}
        />
      </Main>
      <Footer>
        <Button
          theme="monochrome-bordered"
          onPress={() => navigate(routes.onboarding.shopSetup)}>
          Get Started
        </Button>
      </Footer>
    </Page>
  )
})

const Page = styled(Container)`
  padding-top: ${({theme}) => theme.containerPadding}px;
  justify-content: space-between;
`

const Header = styled.View`
  padding-top: ${({theme}) => theme.containerPadding}px;
  align-items: center;
  max-width: 100%;
  margin-bottom: 35px;
`

const Title = styled(Heading)`
  text-align: left;
  font-family: ${({theme}) => theme.fonts.regular};
  margin-bottom: 10px;
`

const Words = styled(InfiniteTypist)`
  font-family: ${({theme}) => theme.fonts.regular};
`

const Message = styled(Body)`
  text-align: center;
  max-width: 90%;
`

const Main = styled.View`
  width: 100%;
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
  justify-content: center;
`

const Footer = styled.View`
  flex: 1;
  justify-content: flex-end;
  margin-bottom: ${({theme}) => theme.ifIphoneX(39, 15)};
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
`

export default StartSellingScreen
