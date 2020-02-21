import React from 'react'
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs'
import {tabBarOptions} from 'theme/navigation'
import {tabBarIcon} from '../components/TabBarIcon'
import {FeedNavigator} from './FeedNavigator'
import {ExploreNavigator} from './ExploreNavigator'
import {ChatNavigator} from './ChatNavigator'
import {routes} from '../routes'

const Tab = createBottomTabNavigator()

export const TabNavigator = () => {
  return (
    <Tab.Navigator
      initialRouteName={routes.tabs.home}
      tabBarOptions={tabBarOptions}
      screenOptions={({route}) => ({
        tabBarIcon: tabBarIcon(route.name),
      })}>
      <Tab.Screen name={routes.tabs.home} component={FeedNavigator} />
      <Tab.Screen name={routes.tabs.explore} component={ExploreNavigator} />
      <Tab.Screen name={routes.tabs.inbox} component={ChatNavigator} />
    </Tab.Navigator>
  )
}
