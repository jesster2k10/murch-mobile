import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {ExploreScreen} from 'features/explore'
import {headerStyle, headerTitleStyle} from 'theme/navigation'
import {routes} from '../routes'

const Stack = createStackNavigator()

const ExploreNavigator = () => {
  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        headerStyle,
        headerTitleStyle,
      }}>
      <Stack.Screen name={routes.tabs.explore} component={ExploreScreen} />
      {/* <Stack.Screen
        name={routes.explore.page}
        component={ExplorePageScreen}
        options={{title: ''}}
      /> */}
    </Stack.Navigator>
  )
}

export {ExploreNavigator}
