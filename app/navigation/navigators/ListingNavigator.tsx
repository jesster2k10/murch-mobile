import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {
  ListingScreen,
  CommentsScreen,
  LikesScreen,
  EditListingScreen,
  EditVariantScreen,
  EditMediaScreen,
  CreateListingScreen,
} from 'features/listing'
import {ExplorePageScreen} from 'features/explore'
import {NavigationButton, NavigationButtons} from 'components'
import {headerStyle, headerTitleStyle} from 'theme/navigation'
import {routes} from '../routes'

const Stack = createStackNavigator()

const ListingNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName={routes.listing.create}
      screenOptions={{
        headerStyle,
        headerTitleStyle,
        headerLeft: () => (
          <NavigationButtons position="left">
            <NavigationButton type="back" />
          </NavigationButtons>
        ),
      }}>
      <Stack.Screen
        name={routes.listing.detail}
        component={ListingScreen}
        options={{title: ''}}
      />
      <Stack.Screen
        name={routes.listing.create}
        component={CreateListingScreen}
      />
      <Stack.Screen name={routes.listing.edit} component={EditListingScreen} />
      <Stack.Screen
        name={routes.listing.editVariant}
        component={EditVariantScreen}
      />
      <Stack.Screen
        name={routes.listing.editMedia}
        component={EditMediaScreen}
      />
      <Stack.Screen
        name={routes.listing.comments}
        component={CommentsScreen}
        options={{title: 'Comments'}}
      />
      <Stack.Screen
        name={routes.listing.likes}
        component={LikesScreen}
        options={{title: 'Likes'}}
      />
      <Stack.Screen
        name={routes.listing.explorePage}
        component={ExplorePageScreen}
      />
    </Stack.Navigator>
  )
}

export {ListingNavigator}
