import React from 'react'
import {StyleSheet} from 'react-native'
import {createStackNavigator} from '@react-navigation/stack'
import {
  PersonalizeBrandsScreen,
  PersonalizeCategoriesScreen,
} from 'features/personalize'
import {NavigationButtons, NavigationButton} from 'components'
import {useNavigationStyles} from 'hooks'
import {routes} from '../routes'

const Stack = createStackNavigator()

const PersonalizeNavigator = () => {
  const {headerStyle, headerTitleStyle} = useNavigationStyles()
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
