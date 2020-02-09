import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {FeedScreen} from 'features/feed'
import {headerStyle, headerTitleStyle} from 'theme/navigation'
import {routes} from '../routes'

const Stack = createStackNavigator()

const FeedNavigator = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle,
        headerTitleStyle,
      }}>
      <Stack.Screen name={routes.tabs.home} component={FeedScreen} />
    </Stack.Navigator>
  )
}

export {FeedNavigator}
