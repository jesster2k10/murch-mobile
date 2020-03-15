import React from 'react'
import {createStackNavigator, TransitionPresets} from '@react-navigation/stack'
import {SellScreen} from 'features/sell'
import {CheckoutScreen} from 'features/checkout'
import {EditProfileScreen} from 'features/user'
import {headerTitleStyle, headerStyle} from 'theme/navigation'
import {routes} from './routes'
import {CategoryNavigator} from './navigators/CategoryNavigator'
import {PurchaseNavigator} from './navigators/PurchaseNavigator'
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
      <Stack.Screen
        name={routes.modals.categories}
        component={CategoryNavigator}
        options={{header: () => null}}
      />
      <Stack.Screen
        name={routes.modals.checkout}
        component={CheckoutScreen}
        options={{header: () => null}}
      />
      <Stack.Screen
        name={routes.modals.purchase}
        component={PurchaseNavigator}
        options={{
          header: () => null,
          cardStyle: {backgroundColor: 'transparent'},
          gestureResponseDistance: {vertical: 1000},
        }}
      />
      <Stack.Screen
        name={routes.modals.editProfile}
        component={EditProfileScreen}
        options={{title: 'Edit Profile'}}
      />
    </Stack.Navigator>
  )
}

export {RootNavigator}
