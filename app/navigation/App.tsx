import React, {useState, useEffect} from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import isEmpty from 'lodash/isEmpty'
import {getAccessToken} from '../store/auth'
import SplashScreen from '../screens/SplashScreen'
import {AuthNavigator} from './navigators/AuthNavigator'
import {RootNavigator} from './Root'

const Stack = createStackNavigator()

const AppNavigator = () => {
  const [accessToken, setAccessToken] = useState<string | null>(null)
  const [loading, setLoading] = useState(true)

  const fetchToken = async () => {
    setLoading(true)
    const token = await getAccessToken()
    setAccessToken(token)
    setLoading(false)
  }

  useEffect(() => {
    fetchToken()
  }, [])

  if (loading) {
    return <SplashScreen />
  }

  return (
    <Stack.Navigator
      screenOptions={{header: () => null}}
      headerMode="none"
      initialRouteName={isEmpty(accessToken) ? 'Auth' : 'Auth'}>
      <Stack.Screen name="Auth" component={AuthNavigator} />
      <Stack.Screen name="Root" component={RootNavigator} />
    </Stack.Navigator>
  )
}

export default AppNavigator
