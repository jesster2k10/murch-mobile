import React from 'react'
import {TabBar} from 'react-native-tab-view'
import {themeStyles, colors} from 'theme'

export const renderTabBar = (props: any) => (
  <TabBar
    {...props}
    style={themeStyles.tabBar}
    indicatorStyle={themeStyles.tabBarIndicator}
    labelStyle={themeStyles.tabBarTitle}
    activeColor={colors.headings}
    inactiveColor="grey"
    getLabelText={t => t.route.title}
    bounces
  />
)

export const renderInfiniteTabBar = (props: any) => (
  <TabBar
    {...props}
    style={themeStyles.tabBar}
    tabStyle={{width: 'auto'}}
    indicatorStyle={themeStyles.tabBarIndicator}
    labelStyle={themeStyles.tabBarTitle}
    activeColor={colors.headings}
    inactiveColor="grey"
    getLabelText={t => t.route.title}
    scrollEnabled
    bounces
  />
)
