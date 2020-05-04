import React, {useEffect} from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {useAuth} from 'hooks'
import {useRestore} from 'react-relay-offline'
import SplashScreen from 'screens/SplashScreen'
import environment from '../relay/environment'
import {AuthNavigator} from './navigators/AuthNavigator'
import {RootNavigator} from './Root'

const Stack = createStackNavigator()

const AppNavigator = () => {
  const {signedIn, fetchCurrentUser, fetchCurrentUserLoading} = useAuth()
  const isRehydrated = useRestore(environment)
  useEffect(() => {
    if (signedIn) {
      fetchCurrentUser()
    }
  }, [signedIn])

  if (!isRehydrated && !fetchCurrentUserLoading) {
    return <SplashScreen />
  }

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
