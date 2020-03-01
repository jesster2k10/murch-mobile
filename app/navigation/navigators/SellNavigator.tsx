import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {SellScreen} from 'features/sell'
import {headerStyle, headerTitleStyle} from 'theme/navigation'
import {routes} from '../routes'

const Stack = createStackNavigator()

const SellNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle,
        headerTitleStyle,
      }}>
      <Stack.Screen name={routes.sell} component={SellScreen} />
    </Stack.Navigator>
  )
}

export {SellNavigator}
