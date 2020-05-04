import React, {useEffect} from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {useStore} from 'hooks'
import {useRestore} from 'react-relay-offline'
import SplashScreen from 'screens/SplashScreen'
import {observer} from 'mobx-react'
import environment from '../relay/environment'
import {AuthNavigator} from './navigators/AuthNavigator'
import {RootNavigator} from './Root'

const Stack = createStackNavigator()

const AppNavigator = () => {
  const {auth: store} = useStore()
  const isRehydrated = useRestore(environment)

  useEffect(() => {
    if (store.signedIn) {
      store.fetchCurrentUser()
    }
  }, [store.signedIn])

  if (!isRehydrated && store.state.fetchCurrentUser !== 'pending') {
    return <SplashScreen />
  }

  return (
    <Stack.Navigator
      screenOptions={{header: () => null}}
      headerMode="none"
      initialRouteName={store.signedIn ? 'Root' : 'Auth'}>
      <Stack.Screen name="Auth" component={AuthNavigator} />
      <Stack.Screen name="Root" component={RootNavigator} />
    </Stack.Navigator>
  )
}

export default observer(AppNavigator)
