import React, {Fragment} from 'react'
import {createBottomTabNavigator} from '@react-navigation/bottom-tabs'
import {tabBarOptions} from 'theme/navigation'
import {tabBarIcon} from '../components/TabBarIcon'
import {FeedNavigator} from './FeedNavigator'
import {ExploreNavigator} from './ExploreNavigator'
import {ChatNavigator} from './ChatNavigator'
import {routes} from '../routes'
import {MeNavigator} from './MeNavigator'
import {SellNavigator} from './SellNavigator'
import TabBar from '../components/TabBar'

const Tab = createBottomTabNavigator()

export const TabNavigator = () => {
  return (
    <Tab.Navigator
      initialRouteName={routes.tabs.home}
      tabBarOptions={tabBarOptions}
      tabBar={props => <TabBar {...props} />}
      screenOptions={({route}) => ({
        tabBarIcon: tabBarIcon(route.name),
      })}>
      <Tab.Screen name={routes.tabs.home} component={FeedNavigator} />
      <Tab.Screen name={routes.tabs.explore} component={ExploreNavigator} />
      <Tab.Screen name={routes.tabs.create} component={Fragment} />
      <Tab.Screen name={routes.tabs.inbox} component={ChatNavigator} />
      <Tab.Screen name={routes.tabs.me} component={MeNavigator} />
    </Tab.Navigator>
  )
}
