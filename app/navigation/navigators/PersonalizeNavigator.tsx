import React from 'react'
import {StyleSheet} from 'react-native'
import {createStackNavigator} from '@react-navigation/stack'
import {PersonalizeBrandsScreen} from 'features/personalize'
import {headerStyle, headerTitleStyle} from 'theme/navigation'
import {NavigationButtons} from 'components'
import {NavigationButton} from 'components'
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
        title: null,
      }}>
      <Stack.Screen
        name={routes.personalize.brands}
        component={PersonalizeBrandsScreen}
      />
    </Stack.Navigator>
  )
}

export {PersonalizeNavigator}
