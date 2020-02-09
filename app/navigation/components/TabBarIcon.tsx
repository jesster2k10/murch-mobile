import React from 'react'
import {IconButton} from 'components'
import {routes} from 'navigation/routes'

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

  return <IconButton {...iconProps()} size={25} color={props.tintColor} />
}
