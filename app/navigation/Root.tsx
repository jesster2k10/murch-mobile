import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {ChatScreen} from 'features/chat'
import {headerStyle, headerTitleStyle} from 'theme'
import {TabNavigator} from './navigators/TabNavigator'
import {UserNavigator} from './navigators/UserNavigator'
import {ListingNavigator} from './navigators/ListingNavigator'
import {routes} from './routes'

const Stack = createStackNavigator()

const RootNavigator = () => {
  const nullHeader = {header: () => null}
  return (
    <Stack.Navigator screenOptions={{headerStyle, headerTitleStyle}}>
      <Stack.Screen
        name={routes.main.tabs}
        component={TabNavigator}
        options={nullHeader}
      />
      <Stack.Screen
        name={routes.main.listing}
        component={ListingNavigator}
        options={nullHeader}
      />
      <Stack.Screen
        name={routes.main.user}
        component={UserNavigator}
        options={nullHeader}
      />
      <Stack.Screen
        name={routes.main.chat}
        component={ChatScreen}
        options={{}}
      />
    </Stack.Navigator>
  )
}

export {RootNavigator}
