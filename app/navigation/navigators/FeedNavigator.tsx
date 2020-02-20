import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {FeedScreen} from 'features/feed'
import {headerStyle, headerTitleStyle} from 'theme/navigation'
import {NavigationButtons, NavigationButton} from 'components'
import {routes} from '../routes'

const Stack = createStackNavigator()

const FeedNavigator = () => {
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
