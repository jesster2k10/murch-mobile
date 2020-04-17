import React from 'react'
import {TabBar} from 'react-native-tab-view'
import Icon from 'react-native-vector-icons/Feather'
import {useTheme} from 'styled-components'
import {useColorScheme} from 'react-native-appearance'

const autoWidth = {width: 'auto'}

const ColoredTabBar = (props: any) => {
  const {tabStyle} = props
  const {tabBar, tabBarIndicator, tabBarTitle, headings} = useTheme()
  const state = useColorScheme()
  const iconColor = state === 'dark' ? 'white' : undefined
  return (
    <TabBar
      {...props}
      style={[tabBar, tabStyle]}
      indicatorStyle={tabBarIndicator}
      labelStyle={tabBarTitle}
      activeColor={headings}
      inactiveColor="grey"
      renderIcon={({route, color}: any) => {
        return (
          <Icon
            name={route.icon || 'check'}
            color={iconColor || color}
            size={18}
          />
        )
      }}
    />
  )
}

export const renderTabBar = (props: any) => (
  <ColoredTabBar {...props} getLabelText={(t: any) => t.route.title} bounces />
)

export const renderIconTabBar = (props: any) => (
  <ColoredTabBar {...props} bounces getLabelText={() => null} />
)

export const renderInfiniteTabBar = (props: any) => (
  <ColoredTabBar
    {...props}
    tabStyle={autoWidth}
    getLabelText={(t: any) => t.route.title}
    scrollEnabled
    bounces
  />
)
