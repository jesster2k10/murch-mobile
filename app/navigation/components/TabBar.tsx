import React, {useEffect} from 'react'
import {BottomTabBarProps, BottomTabBar} from '@react-navigation/bottom-tabs'
import {routes} from 'navigation/routes'

const TabBar = (props: BottomTabBarProps) => {
  const {navigation} = props

  useEffect(() => {
    // @ts-ignore
    navigation.addListener('tabPress', event => {
      console.log(event)
      if (event.target === routes.tabs.create) {
        event.preventDefault()
        console.log('wet pussy')
      }
    })
  }, [])

  return (
    <>
      <BottomTabBar {...props} />
    </>
  )
}

export default TabBar
