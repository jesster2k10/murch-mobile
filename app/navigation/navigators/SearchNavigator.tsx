import React from 'react'
import {createStackNavigator, TransitionPresets} from '@react-navigation/stack'
import {SearchResultsScreen, FilterScreen, FiltersScreen} from 'features/search'
import {useNavigationStyles} from 'hooks'
import {routes} from '../routes'

const Stack = createStackNavigator()

const SearchNavigator = () => {
  const {headerStyle, headerTitleStyle} = useNavigationStyles()
  return (
    <Stack.Navigator
      headerMode="screen"
      mode="modal"
      screenOptions={{
        headerStyle,
        headerTitleStyle,
        gestureResponseDistance: {vertical: 1000},
        cardStyle: {
          backgroundColor: 'transparent',
        },
        gestureEnabled: true,
        cardOverlayEnabled: true,
        ...TransitionPresets.ModalPresentationIOS,
      }}>
      <Stack.Screen
        name={routes.search.results}
        component={SearchResultsScreen}
        options={{title: ''}}
      />
      <Stack.Screen
        name={routes.search.filters}
        component={FiltersScreen}
        options={{header: () => null}}
      />
      <Stack.Screen
        name={routes.search.filter}
        component={FilterScreen}
        options={{header: () => null}}
      />
    </Stack.Navigator>
  )
}

export {SearchNavigator}
