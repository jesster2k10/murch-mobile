import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {PurchaseScreen, ShippingScreen} from 'features/purchase'
import {headerStyle, headerTitleStyle} from 'theme/navigation'
import {routes} from '../routes'

const Stack = createStackNavigator()

const PurchaseNavigator = () => {
  return (
    <Stack.Navigator
      headerMode="none"
      screenOptions={{
        headerStyle,
        headerTitleStyle,
        headerStatusBarHeight: 15,
        cardStyle: {backgroundColor: 'transparent'},
      }}>
      <Stack.Screen name={routes.purchase.page} component={PurchaseScreen} />
      <Stack.Screen
        name={routes.purchase.shipping}
        component={ShippingScreen}
      />
    </Stack.Navigator>
  )
}

export {PurchaseNavigator}
