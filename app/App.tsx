import 'lib/register'
import React from 'react'
import {NavigationNativeContainer} from '@react-navigation/native'
import {RootNavigator} from 'navigation/Root'
import {lightTheme} from 'theme/application'
import {ThemeProvider} from 'styled-components'

const App = () => {
  return (
    <ThemeProvider theme={lightTheme}>
      <NavigationNativeContainer>
        <RootNavigator />
      </NavigationNativeContainer>
    </ThemeProvider>
  )
}

export {App}
