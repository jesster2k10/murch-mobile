import React from 'react'
import {IconButton} from 'components'
import {routes} from 'navigation/routes'

// Taken from @react-navigation/tabs source code
import {View, StyleSheet, StyleProp, ViewStyle} from 'react-native'
import {Route} from '@react-navigation/native'

type Props = {
  route: Route<string>
  size: number
  activeOpacity: number
  inactiveOpacity: number
  activeTintColor: string
  inactiveTintColor: string
  renderIcon: (props: {
    focused: boolean
    color: string
    size: number
  }) => React.ReactNode
  style: StyleProp<ViewStyle>
}

export default function TabBarIcon({
  activeOpacity,
  inactiveOpacity,
  activeTintColor,
  inactiveTintColor,
  renderIcon,
  size,
  style,
}: Props) {
  // We render the icon twice at the same position on top of each other:
  // active and inactive one, so we can fade between them.
  return (
    <View style={style}>
      <View style={[styles.icon, {opacity: activeOpacity}]}>
        {renderIcon({
          focused: true,
          size,
          color: activeTintColor,
        })}
      </View>
      <View style={[styles.icon, {opacity: inactiveOpacity}]}>
        {renderIcon({
          focused: false,
          size,
          color: inactiveTintColor,
        })}
      </View>
    </View>
  )
}

const styles = StyleSheet.create({
  icon: {
    // We render the icon twice at the same position on top of each other:
    // active and inactive one, so we can fade between them:
    // Cover the whole iconContainer:
    position: 'absolute',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100%',
    width: '100%',
    // Workaround for react-native >= 0.54 layout bug
    minWidth: 25,
  },
})

export const tabBarIcon: any = (routeName: string) => (props: any) => {
  const iconProps = (): any => {
    switch (routeName) {
      case routes.tabs.home:
        return {icon: 'home', type: 'feather'}
      case routes.tabs.inbox:
        return {icon: 'inbox', type: 'feather'}
      case routes.tabs.explore:
        return {icon: 'search', type: 'feather'}
      case routes.tabs.me:
        return {icon: 'user-circle-o', type: 'fa'}
      case routes.tabs.create:
        return {icon: 'plus-square', type: 'feather'}
      case routes.tabs.dashboard:
        return {icon: 'view-dashboard-outline', type: 'md-community'}
      default:
        return {icon: ''}
    }
  }

  return <IconButton {...iconProps()} size={25} color={props.color} />
}
