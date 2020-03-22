import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {SettingsScreen, PoliciesScreen} from 'features/settings'
import {DashboardScreen} from 'features/dashboard'
import {headerStyle, headerTitleStyle} from 'theme/navigation'
import {NavigationButton, NavigationButtons} from 'components'
import {routes} from '../routes'

const Stack = createStackNavigator()

const SettingsNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName={routes.settings.dashboard}
      screenOptions={{
        headerStyle,
        headerTitleStyle,
        headerLeft: () => (
          <NavigationButtons>
            <NavigationButton type="back" />
          </NavigationButtons>
        ),
      }}>
      <Stack.Screen name={routes.settings.page} component={SettingsScreen} />
      <Stack.Screen
        name={routes.settings.policies}
        component={PoliciesScreen}
      />
      <Stack.Screen
        name={routes.settings.dashboard}
        component={DashboardScreen}
      />
    </Stack.Navigator>
  )
}

export {SettingsNavigator}
