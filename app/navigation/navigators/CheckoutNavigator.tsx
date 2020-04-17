import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {CheckoutScreen} from 'features/checkout'
import {useNavigationStyles} from 'hooks'
import {routes} from '../routes'

const Stack = createStackNavigator()

const CheckoutNavigator = () => {
  const {headerStyle, headerTitleStyle} = useNavigationStyles()
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle,
        headerTitleStyle,
        headerStatusBarHeight: 15,
      }}>
      <Stack.Screen name={routes.checkout.detail} component={CheckoutScreen} />
    </Stack.Navigator>
  )
}

export {CheckoutNavigator}
