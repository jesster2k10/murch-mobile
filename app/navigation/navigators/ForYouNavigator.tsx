import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {ForYouScreen} from 'features/forYou'
import {headerStyle, headerTitleStyle} from 'theme/navigation'
import {routes} from '../routes'

const Stack = createStackNavigator()

const ForYouNavigator = () => {
  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        headerStyle,
        headerTitleStyle,
      }}>
      <Stack.Screen name={routes.forYou.page} component={ForYouScreen} />
    </Stack.Navigator>
  )
}

export {ForYouNavigator}
