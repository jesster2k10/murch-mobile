import React from 'react'
import {
  BottomCard,
  BottomCardContainer,
  Body,
  Small,
  Button,
  Icon,
} from 'components'
import styled, {useTheme} from 'styled-components/native'
import {useNavigation} from '@react-navigation/native'
import routes from 'navigation/routes'
import {Platform} from 'react-native'

const RegisterOptionsScreen = () => {
  const {screenWidth} = useTheme()
  const {navigate} = useNavigation()

  const goToLogin = () => {
    navigate(routes.auth.login)
  }

  const goToRegister = () => {
    navigate(routes.auth.register.page)
  }
  const majorVersionIOS = parseInt(String(Platform.Version), 10)
  const hasAppleSignIn = majorVersionIOS >= 13 && Platform.OS === 'ios'

  return (
    <BottomCardContainer>
      <BottomCard height={screenWidth * 1.3} borderedHeader={false}>
        <Content>
          <Title>Sign up for MURCH</Title>
          <Message>
            Create a free account and start exploring your personalised world of
            fashion
          </Message>
          <Buttons>
            {hasAppleSignIn && (
              <SocialButton
                buttonTheme="dark"
                icon={<Icon type="fa" icon="apple" />}>
                Continue with Apple
              </SocialButton>
            )}
            <SocialButton icon={<Icon type="fa" icon="google" />}>
              Continue with Google
            </SocialButton>
            <SocialButton icon={<Icon type="fa" icon="facebook-square" />}>
              Continue with Facebook
            </SocialButton>
            <SocialButton
              icon={<Icon type="fa" icon="envelope-o" />}
              onPress={goToRegister}>
              Continue with Email
            </SocialButton>
          </Buttons>
          <Footer>
            <FooterButton
              buttonTheme="clear-dark"
              icon={<Icon type="feather" icon="arrow-right" />}
              iconPosition="right"
              onPress={goToLogin}>
              Login with Email
            </FooterButton>
            <FooterButton
              buttonTheme="clear-dark"
              icon={<Icon type="feather" icon="arrow-right" />}
              iconPosition="right"
              onPress={() => navigate(routes.auth.forgotPassword)}>
              Forgot Your Password?
            </FooterButton>
          </Footer>
        </Content>
      </BottomCard>
    </BottomCardContainer>
  )
}

const Content = styled.View`
  padding: ${({theme}) => theme.containerPadding}px;
  margin-top: -5px;
`
const Title = styled(Body)`
  font-family: ${({theme}) => theme.fonts.medium};
  margin-bottom: 5px;
  font-size: ${({theme}) => theme.rfs(14)};
`
const Message = styled(Small)``

const Footer = styled.View``

const Buttons = styled.View`
  flex-direction: column;
  margin-top: 5px;
  ${({theme}) => theme.borderBottom};
  padding-bottom: 15px;
`

const SocialButton = styled(Button)`
  margin-top: 10px;
`

const FooterButton = styled(Button)`
  padding-top: 15px;
  ${({theme}) => theme.borderBottom};
  padding-bottom: 15px;
`

export default RegisterOptionsScreen
