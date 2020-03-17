import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {StartSellingScreen} from 'features/onboarding'
import {headerStyle, headerTitleStyle} from 'theme/navigation'
import {routes} from '../routes'

const Stack = createStackNavigator()

const OnBoardingNavigator = () => {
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
    </Stack.Navigator>
  )
}

export {OnBoardingNavigator}
