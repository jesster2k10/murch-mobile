import React from 'react'
import {createStackNavigator, TransitionPresets} from '@react-navigation/stack'
import {CheckoutScreen} from 'features/checkout'
import {
  CountryPickerScreen,
  PhotoPickerScreen,
  CategoryPickerScreen,
} from 'features/pickers'
import {CreateVariationScreen, CreateListingScreen} from 'features/listing'
import {CreateOfferScreen} from 'features/offers'
import {PurchaseScreen} from 'features/purchase'
import {AddressPickerScreen, CreateAddressScreen} from 'features/address'
import {useNavigationStyles} from 'hooks'
import {RegisterOptionsScreen} from 'features/auth'
import {routes} from './routes'
import {CategoryNavigator} from './navigators/CategoryNavigator'
import MainNavigator from './Main'
import {OnBoardingNavigator} from './navigators/OnBoardingNavigator'
import {PersonalizeNavigator} from './navigators/PersonalizeNavigator'
import {AuthNavigator} from './navigators/AuthNavigator'

const Stack = createStackNavigator()

const RootNavigator = () => {
  const cardModal = {
    header: () => null,
    cardStyle: {backgroundColor: 'transparent'},
    gestureResponseDistance: {vertical: 1000},
  }
  const {headerStyle, headerTitleStyle} = useNavigationStyles()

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
      <Stack.Screen
        name={routes.modals.createListing}
        component={CreateListingScreen}
        options={{title: 'Sell', gestureEnabled: false}}
      />
      <Stack.Screen
        name={routes.modals.categories}
        component={CategoryNavigator}
        options={{header: () => null}}
      />
      <Stack.Screen name={routes.modals.checkout} component={CheckoutScreen} />
      <Stack.Screen
        name={routes.modals.purchase}
        component={PurchaseScreen}
        options={cardModal}
      />
      <Stack.Screen
        name={routes.modals.onboarding}
        component={OnBoardingNavigator}
        options={{header: () => null}}
      />
      <Stack.Screen
        name={routes.pickers.country}
        component={CountryPickerScreen}
      />
      <Stack.Screen
        name={routes.pickers.address}
        component={AddressPickerScreen}
      />
      <Stack.Screen
        name={routes.pickers.photo}
        component={PhotoPickerScreen}
        options={cardModal}
      />
      <Stack.Screen
        name={routes.pickers.category}
        component={CategoryPickerScreen}
      />
      <Stack.Screen
        name={routes.modals.createVariation}
        component={CreateVariationScreen}
        options={cardModal}
      />
      <Stack.Screen
        name={routes.modals.registerOptions}
        component={RegisterOptionsScreen}
        options={cardModal}
      />
      <Stack.Screen
        name={routes.modals.createOffer}
        component={CreateOfferScreen}
      />
      <Stack.Screen
        name={routes.modals.createAddress}
        component={CreateAddressScreen}
      />
      <Stack.Screen
        name={routes.modals.personalize}
        component={PersonalizeNavigator}
        options={{headerShown: false}}
      />
      <Stack.Screen
        name={routes.modals.auth}
        component={AuthNavigator}
        options={{headerShown: false}}
      />
    </Stack.Navigator>
  )
}

export {RootNavigator}
