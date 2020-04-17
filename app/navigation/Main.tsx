import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {ChatScreen} from 'features/chat'
import {CartScreen} from 'features/cart'
import {BookmarksScreen} from 'features/bookmarks'
import {OffersScreen} from 'features/offers'
import {useNavigationStyles} from 'hooks'
import {WebViewScreen} from '../screens'
import {UserNavigator} from './navigators/UserNavigator'
import {ListingNavigator} from './navigators/ListingNavigator'
import {routes} from './routes'
import {SearchNavigator} from './navigators/SearchNavigator'
import {AddressNavigator} from './navigators/AddressNavigator'
import {TabNavigator} from './navigators/TabNavigator'
import {SettingsNavigator} from './navigators/SettingsNavigator'
import {CategoryNavigator} from './navigators/CategoryNavigator'

const Stack = createStackNavigator()

const MainNavigator = () => {
  const nullHeader = {header: () => null}
  const {headerStyle, headerTitleStyle} = useNavigationStyles()
  return (
    <Stack.Navigator
      screenOptions={{headerStyle, headerTitleStyle}}
      initialRouteName={routes.main.tabs}>
      <Stack.Screen
        name={routes.main.tabs}
        component={TabNavigator}
        options={nullHeader}
      />
      <Stack.Screen
        name={routes.main.search}
        component={SearchNavigator}
        options={nullHeader}
      />
      <Stack.Screen
        name={routes.main.listing}
        component={ListingNavigator}
        options={nullHeader}
      />
      <Stack.Screen
        name={routes.main.user}
        component={UserNavigator}
        options={nullHeader}
      />
      <Stack.Screen
        name={routes.main.addresses}
        component={AddressNavigator}
        options={nullHeader}
      />
      <Stack.Screen
        name={routes.main.chat}
        component={ChatScreen}
        options={{
          title: '',
          header: () => null,
        }}
      />
      <Stack.Screen
        name={routes.main.cart}
        component={CartScreen}
        options={{}}
      />
      <Stack.Screen
        name={routes.main.settings}
        component={SettingsNavigator}
        options={nullHeader}
      />
      <Stack.Screen
        name={routes.main.webView}
        component={WebViewScreen}
        options={{}}
      />
      <Stack.Screen
        name={routes.main.categories}
        component={CategoryNavigator}
        options={nullHeader}
      />
      <Stack.Screen name={routes.main.bookmarks} component={BookmarksScreen} />
      <Stack.Screen name={routes.main.offers} component={OffersScreen} />
    </Stack.Navigator>
  )
}

export default MainNavigator
