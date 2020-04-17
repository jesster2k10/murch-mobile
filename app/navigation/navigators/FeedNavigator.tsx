import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {FeedScreen} from 'features/feed'
import {NavigationButtons, NavigationButton} from 'components'
import {useNavigationStyles} from 'hooks'
import {routes} from '../routes'

const Stack = createStackNavigator()

const FeedNavigator = () => {
  const {headerStyle, headerTitleStyle} = useNavigationStyles()
  return (
    <Stack.Navigator
      screenOptions={{
        headerStyle,
        headerTitleStyle,
        headerRight: () => (
          <NavigationButtons>
            <NavigationButton type="cart" />
          </NavigationButtons>
        ),
      }}>
      <Stack.Screen
        name={routes.tabs.home}
        component={FeedScreen}
        options={{title: 'Murch'}}
      />
    </Stack.Navigator>
  )
}

export {FeedNavigator}
