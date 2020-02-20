import 'lib/register'
import React from 'react'
import {NavigationContainer} from '@react-navigation/native'
import {RootNavigator} from 'navigation/Root'
import {lightTheme} from 'theme/application'
import {ThemeProvider} from 'styled-components'
import {ZoomImageProvider} from 'components/zoom'
import {navigationRef} from 'navigation/service'

const App = () => {
  return (
    <ThemeProvider theme={lightTheme}>
      <ZoomImageProvider>
        <NavigationContainer ref={navigationRef}>
          <RootNavigator />
        </NavigationContainer>
      </ZoomImageProvider>
    </ThemeProvider>
  )
}

export {App}
