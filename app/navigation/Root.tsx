import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {TabNavigator} from './navigators/TabNavigator'
import {UserNavigator} from './navigators/UserNavigator'
import {ListingNavigator} from './navigators/ListingNavigator'
import {routes} from './routes'

const Stack = createStackNavigator()

const RootNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{header: () => null}}>
      <Stack.Screen name={routes.main.tabs} component={TabNavigator} />
      <Stack.Screen name={routes.main.listing} component={ListingNavigator} />
      <Stack.Screen name={routes.main.user} component={UserNavigator} />
    </Stack.Navigator>
  )
}

export {RootNavigator}
