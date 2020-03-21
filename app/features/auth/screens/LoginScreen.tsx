import React, {Component} from 'react'
import {
  Container,
  NavigationButtons,
  NavigationButton,
  Form,
  Small,
  IconButton,
  Uppercase,
} from 'components'
import {Keyboard} from 'react-native'
import {NavigationProp} from '@react-navigation/native'
import {SignInMutationVariables} from 'generated/SignInMutation.graphql'
import ProgressHUD from 'lib/native/ProgressHUD'
import {SignInMutation} from 'mutations'
import {storeAuthResponse} from 'store/auth'
import {Formik} from 'formik'
import styled from 'styled-components/native'
import {buttonThemes} from 'theme'
import {routes} from 'navigation/routes'
import loginValidationSchema from '../validation/login'

const {InputRow, Submit} = Form

interface LoginScreenProps {
  navigation: NavigationProp<any>
}

class LoginScreen extends Component<LoginScreenProps> {
  // eslint-disable-next-line class-methods-use-this
  private get initialValues(): SignInMutationVariables {
    // return {
    //   email: 'jesster2k10@gmail.com',
    //   password: 'password',
    // }
    return {
      email: 'erik@hackett.co',
      password: 'password',
    }
  }

  componentDidMount = () => {
    const {navigation} = this.props
    navigation.setOptions({
      title: 'Login',
      headerLeft: () => (
        <NavigationButtons>
          <NavigationButton type="back" />
        </NavigationButtons>
      ),
    })
  }

  onSubmit = async (values: SignInMutationVariables) => {
    const {navigation} = this.props
    ProgressHUD.show()
    try {
      const {
        signIn: {error, authToken, user},
      } = await SignInMutation.commit(values)
      if (!error) {
        await storeAuthResponse(authToken, user)
        ProgressHUD.show(null, 'success')
        navigation.navigate(routes.main.tabs)
      } else {
        ProgressHUD.show(error, 'error')
      }
    } catch (error) {
      ProgressHUD.show('Failed to sign in', 'error')
    }
  }

  render() {
    const socialButtonStyle = {
      ...buttonThemes['monochrome-bordered'].style,
      width: 50,
      height: 50,
      borderRadius: 25,
      justifyContent: 'center',
      alignItems: 'center',
      marginHorizontal: 5,
    }

    return (
      <Container onTouchStart={Keyboard.dismiss}>
        <Formik
          validateOnMount
          validationSchema={loginValidationSchema}
          onSubmit={this.onSubmit}
          initialValues={this.initialValues}>
          {() => (
            <Form>
              <InputRow
                name="email"
                title="Email"
                keyboardType="email-address"
                autoFocus
              />
              <InputRow name="password" title="Password" secureTextEntry />
              <Submit title="Sign In" />
            </Form>
          )}
        </Formik>
        <Other>
          <OtherAction>Create An Account</OtherAction>
          <OtherAction>Forgot Password?</OtherAction>
        </Other>
        <ExtraLoginContainer>
          <ExtraLoginBanner>
            <Dash />
            <ExtraLogin>Or sign in with</ExtraLogin>
            <Dash />
          </ExtraLoginBanner>
          <Socials>
            <IconButton
              type="fa"
              icon="facebook-f"
              containerStyle={socialButtonStyle}
            />
            <IconButton
              type="fa"
              icon="instagram"
              containerStyle={socialButtonStyle}
            />
            <IconButton
              type="fa"
              icon="google"
              containerStyle={socialButtonStyle}
            />
          </Socials>
        </ExtraLoginContainer>
      </Container>
    )
  }
}

const Other = styled.View`
  flex-direction: row;
  justify-content: space-between;
  padding-top: 15px;
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
`

const OtherAction = styled(Small)`
  font-size: ${({theme}) => theme.rfs(11)}px;
  font-family: ${({theme}) => theme.fonts.regular};
`

const ExtraLoginContainer = styled.View``

const ExtraLoginBanner = styled.View`
  flex-direction: row;
  align-items: center;
  padding: 25px 0;
`

const Dash = styled.View`
  flex: 1;
  height: 0.5px;
  background-color: ${({theme}) => theme.headings};
  margin-left: 15px;
  margin-right: 15px;
`

const ExtraLogin = styled(Uppercase)`
  color: ${({theme}) => theme.headings};
`

const Socials = styled.View`
  flex-direction: row;
  flex: 1;
  align-items: flex-start;
  justify-content: center;
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
  padding-bottom: ${({theme}) => theme.ifIphoneX(44, 10)}px;
`

export default LoginScreen
