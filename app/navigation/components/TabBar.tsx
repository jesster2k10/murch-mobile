/* eslint-disable import/no-unresolved */
import React from 'react'
import AnimatedTabBar, {TabsConfigsType} from '@gorhom/animated-tabbar/src'
import {ifIphoneX} from 'react-native-iphone-x-helper'
import HomeIcon from './icons/Home'
import ProfileIcon from './icons/Profile'
import SearchIcon from './icons/Search'
import InboxIcon from './icons/Inbox'
import SellIcon from './icons/Sell'
import {routes} from '../routes'
import {fontFamilies} from '../../theme'

console.disableYellowBox = true

const background = {
  activeColor: 'rgba(207,235,239,1)',
  inactiveColor: 'rgba(207,235,239,0)',
}

const labelStyle = {
  color: '#1194AA',
  fontFamily: fontFamilies.regular,
}

const tabs: TabsConfigsType = {
  [routes.tabs.home]: {
    icon: {
      component: HomeIcon,
      activeColor: 'rgba(17,148,170,1)',
      inactiveColor: 'rgba(0,0,0,1)',
    },
    labelStyle,
    background,
  },
  [routes.tabs.explore]: {
    icon: {
      component: SearchIcon,
      activeColor: 'rgba(17,148,170,1)',
      inactiveColor: 'rgba(0,0,0,1)',
    },
    labelStyle,
    background,
  },
  [routes.tabs.sell]: {
    icon: {
      component: SellIcon,
      activeColor: 'rgba(17,148,170,1)',
      inactiveColor: 'rgba(0,0,0,1)',
    },
    labelStyle,
    background,
  },
  [routes.tabs.inbox]: {
    icon: {
      component: InboxIcon,
      activeColor: 'rgba(17,148,170,1)',
      inactiveColor: 'rgba(0,0,0,1)',
    },
    labelStyle,
    background,
  },
  [routes.tabs.me]: {
    icon: {
      component: ProfileIcon,
      activeColor: 'rgba(17,148,170,1)',
      inactiveColor: 'rgba(0,0,0,1)',
    },
    labelStyle,
    background,
  },
}

export const renderTabBar = (props: any) => (
  <AnimatedTabBar
    {...props}
    tabs={tabs}
    labelStyle={{fontFamily: fontFamilies.medium}}
  />
)
