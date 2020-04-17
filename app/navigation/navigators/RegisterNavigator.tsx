import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {
  RegisterBirthdayScreen,
  RegisterEmailScreen,
  RegisterUsernameScreen,
  RegisterPasswordScreen,
} from 'features/auth'
import {NavigationButtons, NavigationButton} from 'components'
import {useNavigationStyles} from 'hooks'
import {routes} from '../routes'

const Stack = createStackNavigator()

const RegisterNavigator = () => {
  const {headerStyle, headerTitleStyle} = useNavigationStyles()
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle,
        headerTitleStyle,
        headerStatusBarHeight: 15,
        headerLeft: () => (
          <NavigationButtons>
            <NavigationButton type="back" />
          </NavigationButtons>
        ),
      }}>
      <Stack.Screen
        name={routes.auth.register.birthday}
        component={RegisterBirthdayScreen}
        options={{
          title: 'Sign Up',
          headerLeft: () => (
            <NavigationButtons>
              <NavigationButton type="close" />
            </NavigationButtons>
          ),
        }}
      />
      <Stack.Screen
        name={routes.auth.register.email}
        component={RegisterEmailScreen}
        options={{title: 'Sign Up'}}
      />
      <Stack.Screen
        name={routes.auth.register.username}
        component={RegisterUsernameScreen}
        options={{title: 'Sign Up'}}
      />
      <Stack.Screen
        name={routes.auth.register.password}
        component={RegisterPasswordScreen}
        options={{title: 'Sign Up'}}
      />
    </Stack.Navigator>
  )
}

export {RegisterNavigator}
