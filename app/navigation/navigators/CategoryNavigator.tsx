import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {CategoriesScreen} from 'screens'
import {useNavigationStyles} from 'hooks'
import {routes} from '../routes'

const Stack = createStackNavigator()

const CategoryNavigator = () => {
  const {headerStyle, headerTitleStyle} = useNavigationStyles()
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle,
        headerTitleStyle,
        headerStatusBarHeight: 15,
      }}>
      <Stack.Screen
        name={routes.categories.list}
        component={CategoriesScreen}
      />
    </Stack.Navigator>
  )
}

export {CategoryNavigator}
