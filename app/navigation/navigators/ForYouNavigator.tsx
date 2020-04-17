import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {ForYouScreen} from 'features/forYou'
import {useNavigationStyles} from 'hooks'
import {routes} from '../routes'

const Stack = createStackNavigator()

const ForYouNavigator = () => {
  const {headerStyle, headerTitleStyle} = useNavigationStyles()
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
