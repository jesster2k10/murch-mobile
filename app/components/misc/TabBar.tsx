import React from 'react'
import {TabBar} from 'react-native-tab-view'
import {themeStyles, colors} from 'theme'
import Icon from 'react-native-vector-icons/Feather'

export const renderTabBar = (props: any) => (
  <TabBar
    {...props}
    style={themeStyles.tabBar}
    indicatorStyle={themeStyles.tabBarIndicator}
    labelStyle={themeStyles.tabBarTitle}
    activeColor={colors.headings}
    inactiveColor="grey"
    getLabelText={(t) => t.route.title}
    bounces
  />
)

export const renderIconTabBar = (props: any) => (
  <TabBar
    {...props}
    bounces
    style={themeStyles.tabBar}
    indicatorStyle={themeStyles.tabBarIndicator}
    activeColor={colors.headings}
    inactiveColor={colors.carbon}
    getLabelText={() => null}
    renderIcon={({route, color}) => {
      return <Icon name={route.icon || 'check'} color={color} size={18} />
    }}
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
    getLabelText={(t) => t.route.title}
    scrollEnabled
    bounces
  />
)
