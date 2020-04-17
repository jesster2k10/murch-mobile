import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {InboxScreen} from 'features/chat'
import {useNavigationStyles} from 'hooks'
import {routes} from '../routes'

const Stack = createStackNavigator()

const ChatNavigator = () => {
  const {headerStyle, headerTitleStyle} = useNavigationStyles()
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle,
        headerTitleStyle,
      }}>
      <Stack.Screen name={routes.chat.inbox} component={InboxScreen} />
    </Stack.Navigator>
  )
}

export {ChatNavigator}
