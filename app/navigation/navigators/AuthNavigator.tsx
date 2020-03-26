import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {LoginScreen, RegisterScreen} from 'features/auth'
import {headerStyle, headerTitleStyle} from 'theme/navigation'
import {routes} from '../routes'

const Stack = createStackNavigator()

const AuthNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName={routes.auth.login}
      screenOptions={{
        headerStyle,
        headerTitleStyle,
      }}>
      <Stack.Screen name={routes.auth.login} component={LoginScreen} />
      <Stack.Screen name={routes.auth.register} component={RegisterScreen} />
    </Stack.Navigator>
  )
}

export {AuthNavigator}
