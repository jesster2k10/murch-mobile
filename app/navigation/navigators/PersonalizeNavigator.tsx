import React from 'react'
import {StyleSheet} from 'react-native'
import {createStackNavigator} from '@react-navigation/stack'
import {
  PersonalizeBrandsScreen,
  PersonalizeCategoriesScreen,
} from 'features/personalize'
import {headerStyle, headerTitleStyle} from 'theme/navigation'
import {NavigationButtons, NavigationButton} from 'components'
import {routes} from '../routes'

const Stack = createStackNavigator()

const PersonalizeNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle: {
          ...StyleSheet.flatten(headerStyle),
          borderBottomWidth: 0,
        },
        headerTitleStyle,
        headerLeft: () => (
          <NavigationButtons>
            <NavigationButton type="back" />
          </NavigationButtons>
        ),
        title: '',
        headerStatusBarHeight: 15,
      }}>
      <Stack.Screen
        name={routes.personalize.brands}
        component={PersonalizeBrandsScreen}
      />
      <Stack.Screen
        name={routes.personalize.categories}
        component={PersonalizeCategoriesScreen}
      />
    </Stack.Navigator>
  )
}

export {PersonalizeNavigator}
