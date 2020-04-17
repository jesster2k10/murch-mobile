import React from 'react'
import AnimatedTabBar from '@gorhom/animated-tabbar/src'
import {useColorScheme} from 'react-native-appearance'
import {generateTabs} from 'static/tabs'
import {fontFamilies} from '../../theme'

console.disableYellowBox = true

const ColoredTabBar = (props: any) => {
  const scheme = useColorScheme()
  const tabs = generateTabs(scheme)

  return (
    <AnimatedTabBar
      {...props}
      tabs={tabs}
      labelStyle={{fontFamily: fontFamilies.medium}}
    />
  )
}

export const renderTabBar = (props: any) => <ColoredTabBar {...props} />
