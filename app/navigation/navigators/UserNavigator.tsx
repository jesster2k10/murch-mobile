import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {UserScreen, UserFollowingScreen} from 'features/user'
import {NavigationButton, NavigationButtons} from 'components'
import {UserFollowersScreen} from 'features/user/screens/UserFollowersScreen'
import {useNavigationStyles} from 'hooks'
import {routes} from '../routes'

const Stack = createStackNavigator()

const UserNavigator = () => {
  const {headerStyle, headerTitleStyle} = useNavigationStyles()
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle,
        headerTitleStyle,
        headerLeft: () => (
          <NavigationButtons position="left">
            <NavigationButton type="back" />
          </NavigationButtons>
        ),
      }}>
      <Stack.Screen name={routes.user.page} component={UserScreen} />
      <Stack.Screen
        name={routes.user.following}
        component={UserFollowingScreen}
      />
      <Stack.Screen
        name={routes.user.followers}
        component={UserFollowersScreen}
      />
    </Stack.Navigator>
  )
}

export {UserNavigator}
