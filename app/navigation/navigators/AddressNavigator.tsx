import React from 'react'
import {createStackNavigator} from '@react-navigation/stack'
import {
  AddressesScreen,
  CreateAddressScreen,
  EditAddressScreen,
} from 'features/address'
import {headerStyle, headerTitleStyle} from 'theme/navigation'
import {routes} from '../routes'

const Stack = createStackNavigator()

const AddressNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName={routes.address.list}
      screenOptions={{
        headerStyle,
        headerTitleStyle,
      }}>
      <Stack.Screen name={routes.address.list} component={AddressesScreen} />
      <Stack.Screen
        name={routes.address.create}
        component={CreateAddressScreen}
      />
      <Stack.Screen name={routes.address.edit} component={EditAddressScreen} />
    </Stack.Navigator>
  )
}

export {AddressNavigator}
