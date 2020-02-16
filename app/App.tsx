import 'lib/register'
import React from 'react'
import {NavigationNativeContainer} from '@react-navigation/native'
import {RootNavigator} from 'navigation/Root'
import {lightTheme} from 'theme/application'
import {ThemeProvider} from 'styled-components'
import {ZoomImageProvider} from 'components/zoom'

const App = () => {
  return (
    <ThemeProvider theme={lightTheme}>
      <ZoomImageProvider>
        <NavigationNativeContainer>
          <RootNavigator />
        </NavigationNativeContainer>
      </ZoomImageProvider>
    </ThemeProvider>
  )
}

export {App}
