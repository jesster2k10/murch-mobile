import 'lib/register'
import React from 'react'
import {NavigationContainer} from '@react-navigation/native'
import {RootNavigator} from 'navigation/Root'
import {lightTheme} from 'theme/application'
import {RelayEnvironmentProvider} from 'relay-hooks'
import {Provider} from 'react-redux'
import {PersistGate} from 'redux-persist/integration/react'
import {ThemeProvider} from 'styled-components'
import {ZoomImageProvider} from 'components/zoom'
import {navigationRef} from 'navigation/service'
import {WhisperProvider} from './components'
import store, {persistor} from './store/redux'
import SplashScreen from './screens/SplashScreen'
import {environment} from './store/relay'

const App = () => {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor} loading={<SplashScreen />}>
        <RelayEnvironmentProvider environment={environment}>
          <ThemeProvider theme={lightTheme}>
            <ZoomImageProvider>
              <NavigationContainer ref={navigationRef}>
                <WhisperProvider>
                  <RootNavigator />
                </WhisperProvider>
              </NavigationContainer>
            </ZoomImageProvider>
          </ThemeProvider>
        </RelayEnvironmentProvider>
      </PersistGate>
    </Provider>
  )
}

export {App}
