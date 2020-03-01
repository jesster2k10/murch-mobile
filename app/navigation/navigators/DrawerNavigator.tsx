import React from 'react'
import {createDrawerNavigator} from '@react-navigation/drawer'
import {routes} from 'navigation/routes'
import {TabNavigator} from './TabNavigator'
import DrawerContent from '../components/DrawerContent'

const Drawer = createDrawerNavigator()

export const DrawerNavigator = () => {
  return (
    <Drawer.Navigator
      drawerContent={props => <DrawerContent {...props} />}
      drawerPosition="right"
      drawerType="slide"
      overlayColor="transparent">
      <Drawer.Screen name={routes.main.tabs} component={TabNavigator} />
    </Drawer.Navigator>
  )
}
