import React from 'react'
import {createStackNavigator, TransitionPresets} from '@react-navigation/stack'
import {SellScreen} from 'features/sell'
import {headerTitleStyle, headerStyle} from 'theme/navigation'
import {routes} from './routes'
import MainNavigator from './Main'

const Stack = createStackNavigator()

const RootNavigator = () => {
  return (
    <Stack.Navigator
      mode="modal"
      initialRouteName="Main"
      screenOptions={{
        ...TransitionPresets.ModalPresentationIOS,
        cardOverlayEnabled: true,
        headerStatusBarHeight: 15,
        headerTitleStyle,
        headerStyle,
      }}>
      <Stack.Screen
        name="Main"
        component={MainNavigator}
        options={{header: () => null}}
      />
      <Stack.Screen name={routes.modals.sell} component={SellScreen} />
    </Stack.Navigator>
  )
}

export {RootNavigator}
