import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {MeScreen, EditProfileScreen} from 'features/user'
import {useNavigationStyles} from 'hooks'
import {routes} from '../routes'

const Stack = createStackNavigator()

const MeNavigator = () => {
  const {headerStyle, headerTitleStyle} = useNavigationStyles()
  return (
    <Stack.Navigator
      headerMode="screen"
      screenOptions={{
        headerStyle,
        headerTitleStyle,
      }}>
      <Stack.Screen
        name={routes.me.page}
        component={MeScreen}
        options={{title: ''}}
      />
      <Stack.Screen
        name={routes.me.editProfile}
        component={EditProfileScreen}
        options={{title: 'Edit Profile'}}
      />
    </Stack.Navigator>
  )
}

export {MeNavigator}
