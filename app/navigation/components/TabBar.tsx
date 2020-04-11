/* eslint-disable import/no-unresolved */
import React from 'react'
// @ts-ignore
import AnimatedTabBar, {TabsConfigsType} from '@gorhom/animated-tabbar'
import {ifIphoneX} from 'react-native-iphone-x-helper'
import HomeIcon from './icons/Home'
import ProfileIcon from './icons/Profile'
import SearchIcon from './icons/Search'
import InboxIcon from './icons/Inbox'
import SellIcon from './icons/Sell'
import {routes} from '../routes'
import {fontFamilies} from '../../theme'

const tabs: TabsConfigsType = {
  [routes.tabs.home]: {
    labelStyle: {
      color: '#1194AA',
      fontFamily: fontFamilies.regular,
    },
    icon: {
      component: HomeIcon,
      activeColor: 'rgba(17,148,170,1)',
      inactiveColor: 'rgba(0,0,0,1)',
    },
    background: {
      activeColor: 'rgba(207,235,239,1)',
      inactiveColor: 'rgba(207,235,239,0)',
    },
  },
  [routes.tabs.explore]: {
    labelStyle: {
      color: '#1194AA',
      fontFamily: fontFamilies.regular,
    },
    icon: {
      component: SearchIcon,
      activeColor: 'rgba(17,148,170,1)',
      inactiveColor: 'rgba(0,0,0,1)',
    },
    background: {
      activeColor: 'rgba(207,235,239,1)',
      inactiveColor: 'rgba(207,235,239,0)',
    },
  },
  [routes.tabs.create]: {
    labelStyle: {
      color: '#1194AA',
      fontFamily: fontFamilies.regular,
    },
    icon: {
      component: SellIcon,
      activeColor: 'rgba(17,148,170,1)',
      inactiveColor: 'rgba(0,0,0,1)',
    },
    background: {
      activeColor: 'rgba(207,235,239,1)',
      inactiveColor: 'rgba(207,235,239,0)',
    },
  },
  [routes.tabs.inbox]: {
    labelStyle: {
      color: '#1194AA',
      fontFamily: fontFamilies.regular,
    },
    icon: {
      component: InboxIcon,
      activeColor: 'rgba(17,148,170,1)',
      inactiveColor: 'rgba(0,0,0,1)',
    },
    background: {
      activeColor: 'rgba(207,235,239,1)',
      inactiveColor: 'rgba(207,235,239,0)',
    },
  },
  [routes.tabs.me]: {
    labelStyle: {
      color: '#1194AA',
      fontFamily: fontFamilies.regular,
    },
    icon: {
      component: ProfileIcon,
      activeColor: 'rgba(17,148,170,1)',
      inactiveColor: 'rgba(0,0,0,1)',
    },
    background: {
      activeColor: 'rgba(207,235,239,1)',
      inactiveColor: 'rgba(207,235,239,0)',
    },
  },
}

export const renderTabBar = (props: any) => (
  <AnimatedTabBar
    {...props}
    tabs={tabs}
    labelStyle={{fontFamily: fontFamilies.medium}}
  />
)
