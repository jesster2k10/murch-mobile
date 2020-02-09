import React from 'react'
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs'
import {tabBarOptions} from 'theme/navigation'
import {tabBarIcon} from './components/TabBarIcon'
import {FeedNavigator} from './navigators/FeedNavigator'
import {routes} from './routes'

const Tab = createBottomTabNavigator()

const RootNavigator = () => {
  return (
    <Tab.Navigator
      tabBarOptions={tabBarOptions}
      screenOptions={({route}) => ({
        tabBarIcon: tabBarIcon(route.name),
      })}>
      <Tab.Screen name={routes.tabs.home} component={FeedNavigator} />
    </Tab.Navigator>
  )
}

export {RootNavigator}
