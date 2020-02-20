import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {ExplorePageScreen, ExploreScreen} from 'features/explore'
import {headerStyle, headerTitleStyle} from 'theme/navigation'
import {NavigationButtons, NavigationButton} from 'components'
import {routes} from '../routes'

const Stack = createStackNavigator()

const ExploreNavigator = () => {
  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        headerStyle,
        headerTitleStyle,
        headerLeft: () => (
          <NavigationButtons>
            <NavigationButton type="back" />
          </NavigationButtons>
        ),
      }}>
      <Stack.Screen name={routes.tabs.explore} component={ExploreScreen} />
      <Stack.Screen
        name={routes.explore.page}
        component={ExplorePageScreen}
        options={{title: ''}}
      />
    </Stack.Navigator>
  )
}

export {ExploreNavigator}
