import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {StartSellingScreen, ShopSetupScreen} from 'features/onboarding'
import {useNavigationStyles} from 'hooks'
import {routes} from '../routes'

const Stack = createStackNavigator()

const OnBoardingNavigator = () => {
  const {headerStyle, headerTitleStyle} = useNavigationStyles()
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle,
        headerTitleStyle,
        headerStatusBarHeight: 15,
      }}>
      <Stack.Screen
        name={routes.onboarding.startSelling}
        component={StartSellingScreen}
      />
      <Stack.Screen
        name={routes.onboarding.shopSetup}
        component={ShopSetupScreen}
      />
    </Stack.Navigator>
  )
}

export {OnBoardingNavigator}
