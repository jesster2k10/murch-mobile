import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {UserScreen} from 'features/user'
import {NavigationButton, NavigationButtons} from 'components'
import {headerStyle, headerTitleStyle} from 'theme/navigation'
import {routes} from '../routes'

const Stack = createStackNavigator()

const UserNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle,
        headerTitleStyle,
        headerLeft: () => (
          <NavigationButtons position="left">
            <NavigationButton type="back" />
          </NavigationButtons>
        ),
      }}>
      <Stack.Screen name={routes.user} component={UserScreen} />
    </Stack.Navigator>
  )
}

export {UserNavigator}
