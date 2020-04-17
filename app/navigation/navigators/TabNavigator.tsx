import React from 'react'
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs'
import {useNavigationStyles} from 'hooks'
import {routes} from '../routes'
import {renderTabBar} from '../components/TabBar'
import {FeedNavigator} from './FeedNavigator'
import {ExploreNavigator} from './ExploreNavigator'
import {ChatNavigator} from './ChatNavigator'
import {MeNavigator} from './MeNavigator'
import {DashboardNavigator} from './DashboardNavigator'

const Tab = createBottomTabNavigator()

export const TabNavigator = () => {
  const {tabBarOptions} = useNavigationStyles()
  return (
    <Tab.Navigator
      initialRouteName={routes.tabs.me}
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
