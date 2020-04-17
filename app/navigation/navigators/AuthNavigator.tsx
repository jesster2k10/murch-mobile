import React from 'react'
import {createStackNavigator, TransitionPresets} from '@react-navigation/stack'
import {
  LoginScreen,
  LandingScreen,
  RegisterOptionsScreen,
  ForgotPasswordScreen,
} from 'features/auth'
import {NavigationButtons, NavigationButton} from 'components'
import {useNavigationStyles} from 'hooks'
import {routes} from '../routes'
import {RegisterNavigator} from './RegisterNavigator'

const Stack = createStackNavigator()

const AuthNavigator = () => {
  const {headerStyle, headerTitleStyle} = useNavigationStyles()
  return (
    <Stack.Navigator
      mode="modal"
      initialRouteName={routes.auth.landing}
      screenOptions={{
        ...TransitionPresets.ModalPresentationIOS,
        headerStatusBarHeight: 15,
        gestureResponseDistance: {vertical: 1000},
        headerStyle,
        headerTitleStyle,
        headerLeft: () => (
          <NavigationButtons>
            <NavigationButton type="back" />
          </NavigationButtons>
        ),
      }}>
      <Stack.Screen
        name={routes.auth.landing}
        component={LandingScreen}
        options={{headerShown: false, headerLeft: () => <></>}}
      />
      <Stack.Screen
        name={routes.auth.registerOptions}
        component={RegisterOptionsScreen}
        options={{
          headerShown: false,
          cardStyle: {backgroundColor: 'transparent'},
          headerLeft: () => <></>,
        }}
      />
      <Stack.Screen
        name={routes.auth.login}
        component={LoginScreen}
        options={{
          cardOverlayEnabled: true,
          headerLeft: () => (
            <NavigationButtons>
              <NavigationButton type="close" />
            </NavigationButtons>
          ),
        }}
      />
      <Stack.Screen
        name={routes.auth.forgotPassword}
        component={ForgotPasswordScreen}
        options={{
          cardOverlayEnabled: true,
          headerLeft: () => (
            <NavigationButtons>
              <NavigationButton type="close" />
            </NavigationButtons>
          ),
        }}
      />
      <Stack.Screen
        name={routes.auth.register.page}
        component={RegisterNavigator}
        options={{
          headerShown: false,
          cardOverlayEnabled: true,
          gestureEnabled: false,
        }}
      />
    </Stack.Navigator>
  )
}

export {AuthNavigator}
