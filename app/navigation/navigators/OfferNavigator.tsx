import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {OffersScreen, DetailOfferScreen} from 'features/offers'
import {headerStyle, headerTitleStyle} from 'theme/navigation'
import {routes} from '../routes'

const Stack = createStackNavigator()

const OfferNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle,
        headerTitleStyle,
      }}>
      <Stack.Screen name={routes.offers.list} component={OffersScreen} />
      <Stack.Screen name={routes.offers.detail} component={DetailOfferScreen} />
    </Stack.Navigator>
  )
}

export {OfferNavigator}
