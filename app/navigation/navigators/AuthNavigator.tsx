import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {LoginScreen} from 'features/auth'
import {headerStyle, headerTitleStyle} from 'theme/navigation'
import {routes} from '../routes'

const Stack = createStackNavigator()

const AuthNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle,
        headerTitleStyle,
      }}>
      <Stack.Screen
        name={routes.auth.login}
        component={LoginScreen}
        options={{title: 'Murch'}}
      />
    </Stack.Navigator>
  )
}

export {AuthNavigator}
