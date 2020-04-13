import React from 'react'
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs'
import {tabBarOptions} from 'theme/navigation'
import {FeedNavigator} from './FeedNavigator'
import {ExploreNavigator} from './ExploreNavigator'
import {ChatNavigator} from './ChatNavigator'
import {routes} from '../routes'
import {MeNavigator} from './MeNavigator'
import {renderTabBar} from '../components/TabBar'
import {DashboardNavigator} from './DashboardNavigator'

const Tab = createBottomTabNavigator()

export const TabNavigator = () => {
  return (
    <Tab.Navigator
      initialRouteName={routes.tabs.inbox}
      tabBarOptions={tabBarOptions}
      tabBar={renderTabBar}>
      <Tab.Screen name={routes.tabs.home} component={FeedNavigator} />
      <Tab.Screen name={routes.tabs.explore} component={ExploreNavigator} />
      <Tab.Screen name={routes.tabs.me} component={MeNavigator} />
      <Tab.Screen name={routes.tabs.inbox} component={ChatNavigator} />
      <Tab.Screen name={routes.tabs.sell} component={DashboardNavigator} />
    </Tab.Navigator>
  )
}
