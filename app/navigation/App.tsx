import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {useAuth} from 'hooks'
import {useRestore} from 'react-relay-offline'
import SplashScreen from 'screens/SplashScreen'
import {AuthNavigator} from './navigators/AuthNavigator'
import {RootNavigator} from './Root'
import environment from '../relay/environment'

const Stack = createStackNavigator()

const AppNavigator = () => {
  const {signedIn} = useAuth()
  const isRehydrated = useRestore(environment)
  if (!isRehydrated) {
    return <SplashScreen />
  }

  return (
    <Stack.Navigator
      screenOptions={{header: () => null}}
      headerMode="none"
      initialRouteName={signedIn ? 'Auth' : 'Auth'}>
      <Stack.Screen name="Auth" component={AuthNavigator} />
      <Stack.Screen name="Root" component={RootNavigator} />
    </Stack.Navigator>
  )
}

export default AppNavigator
