import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {SellScreen} from 'features/sell'
import {routes} from './routes'
import MainNavigator from './Main'

const Stack = createStackNavigator()

const RootNavigator = () => {
  return (
    <Stack.Navigator mode="modal" initialRouteName="Main">
      <Stack.Screen
        name="Main"
        component={MainNavigator}
        options={{header: () => null}}
      />
      <Stack.Screen name={routes.main.sell} component={SellScreen} />
    </Stack.Navigator>
  )
}

export {RootNavigator}
