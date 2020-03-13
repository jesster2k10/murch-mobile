import React from 'react'
import {createStackNavigator, TransitionPresets} from '@react-navigation/stack'
import {SellScreen} from 'features/sell'
import {routes} from './routes'

const Stack = createStackNavigator()

const ModalNavigator = () => {
  return (
    <Stack.Navigator
      mode="modal"
      screenOptions={{
        ...TransitionPresets.ModalPresentationIOS,
        cardOverlayEnabled: true,
        cardStyle: {backgroundColor: 'transparent'},
      }}>
      <Stack.Screen name={routes.modals.sell} component={SellScreen} />
    </Stack.Navigator>
  )
}

export {ModalNavigator}
