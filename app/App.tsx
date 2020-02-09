import 'lib/register'
import React from 'react'
import {NavigationNativeContainer} from '@react-navigation/native'
import {RootNavigator} from 'navigation/Root'

const App = () => {
  return (
    <NavigationNativeContainer>
      <RootNavigator />
    </NavigationNativeContainer>
  )
}

export {App}
