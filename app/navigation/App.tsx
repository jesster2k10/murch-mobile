import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {useAuth} from 'hooks'
import {AuthNavigator} from './navigators/AuthNavigator'
import {RootNavigator} from './Root'

const Stack = createStackNavigator()

const AppNavigator = () => {
  const {signedIn} = useAuth()

  return (
    <Stack.Navigator
      screenOptions={{header: () => null}}
      headerMode="none"
      initialRouteName={signedIn ? 'Root' : 'Auth'}>
      <Stack.Screen name="Auth" component={AuthNavigator} />
      <Stack.Screen name="Root" component={RootNavigator} />
    </Stack.Navigator>
  )
}

export default AppNavigator
