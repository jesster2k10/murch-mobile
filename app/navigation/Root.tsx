import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {TabNavigator} from './navigators/TabNavigator'
import {UserNavigator} from './navigators/UserNavigator'

const Stack = createStackNavigator()

const RootNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{header: () => null}}>
      <Stack.Screen name="tabs" component={TabNavigator} />
      <Stack.Screen name="user" component={UserNavigator} />
    </Stack.Navigator>
  )
}

export {RootNavigator}
