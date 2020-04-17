import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {DashboardScreen} from 'features/dashboard'
import {useNavigationStyles} from 'hooks'
import {routes} from '../routes'

const Stack = createStackNavigator()

const DashboardNavigator = () => {
  const {headerStyle, headerTitleStyle} = useNavigationStyles()
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle,
        headerTitleStyle,
      }}>
      <Stack.Screen name={routes.dashboard.page} component={DashboardScreen} />
    </Stack.Navigator>
  )
}

export {DashboardNavigator}
