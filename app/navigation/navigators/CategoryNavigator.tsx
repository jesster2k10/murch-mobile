import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {CategoriesScreen, CategoryScreen} from 'features/category'
import {headerStyle, headerTitleStyle} from 'theme/navigation'
import {routes} from '../routes'

const Stack = createStackNavigator()

const CategoryNavigator = () => {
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
      <Stack.Screen name={routes.categories.page} component={CategoryScreen} />
    </Stack.Navigator>
  )
}

export {CategoryNavigator}
