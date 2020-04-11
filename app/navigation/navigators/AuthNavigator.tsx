import React from 'react'
import {createStackNavigator, TransitionPresets} from '@react-navigation/stack'
import {
  LoginScreen,
  RegisterScreen,
  LandingScreen,
  RegisterOptionsScreen,
  ForgotPasswordScreen,
} from 'features/auth'
import {NavigationButtons, NavigationButton} from 'components'
import {headerStyle, headerTitleStyle} from 'theme/navigation'
import {routes} from '../routes'

const Stack = createStackNavigator()

const AuthNavigator = () => {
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
      }}>
      <Stack.Screen
        name={routes.auth.landing}
        component={LandingScreen}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={routes.auth.registerOptions}
        component={RegisterOptionsScreen}
        options={{
          headerShown: false,
          cardStyle: {backgroundColor: 'transparent'},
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
      <Stack.Screen name={routes.auth.register} component={RegisterScreen} />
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
    </Stack.Navigator>
  )
}

export {AuthNavigator}
