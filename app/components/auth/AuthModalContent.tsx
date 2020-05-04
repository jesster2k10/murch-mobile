import React from 'react'
import styled from 'styled-components/native'
import {Platform, StyleProp, ViewStyle} from 'react-native'
import {useNavigation} from '@react-navigation/native'
import routes from 'navigation/routes'
import {push} from 'navigation/service'
import {useSocialAuth} from 'hooks'
import BottomCard, {BottomCardContainer} from '../layout/BottomCard'
import {Body, Small} from '../typography'
import {Button} from '../buttons'
import {Icon} from '../layout/Icon'

interface AuthModalContentProps {
  height?: number
  showClose?: boolean
  title?: string
  headerTitle?: string
  headerStyle?: StyleProp<ViewStyle>
  onClose?: () => void
  borderedHeader?: boolean
  swipeable?: boolean
  target: 'authModal' | 'registerOptions'
}

const AuthModalContent = ({
  height,
  showClose,
  title = 'Sign up for MURCH',
  headerTitle,
  onClose,
  headerStyle,
  borderedHeader,
  swipeable,
  target,
}: AuthModalContentProps) => {
  const {navigate} = useNavigation()
  const {
    signIn: signInWithFacebook,
    loading: signInWithFacebookLoading,
  } = useSocialAuth('facebook')
  const {
    signIn: signInWithGoogle,
    loading: signInWithGoogleLoading,
  } = useSocialAuth('google')
  const handler = target === 'authModal' ? push : navigate
  const targetRoute = target === 'authModal' ? routes.modals.auth : 'Auth'

  const goToLogin = () => {
    if (onClose) onClose()
    handler(targetRoute, {
      screen: routes.auth.login,
      params: {target},
    })
  }

  const goToRegister = () => {
    if (onClose) onClose()
    handler(targetRoute, {
      screen: routes.auth.register.page,
      params: {target},
    })
  }
  const majorVersionIOS = parseInt(String(Platform.Version), 10)
  const hasAppleSignIn = majorVersionIOS >= 13 && Platform.OS === 'ios'

  return (
    <BottomCardContainer>
      <BottomCard
        height={height}
        borderedHeader={borderedHeader}
        showClose={showClose}
        title={headerTitle}
        onClose={onClose}
        headerStyle={headerStyle}
        swipeable={swipeable}>
        <Content>
          <Title>{title}</Title>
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
            <SocialButton
              icon={<Icon type="fa" icon="google" />}
              onPress={signInWithGoogle}
              loading={signInWithGoogleLoading}>
              Continue with Google
            </SocialButton>
            <SocialButton
              icon={<Icon type="fa" icon="facebook-square" />}
              onPress={signInWithFacebook}
              loading={signInWithFacebookLoading}>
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

export default AuthModalContent
