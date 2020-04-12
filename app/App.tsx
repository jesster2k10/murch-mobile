import 'config/register'
import React from 'react'
import {NavigationContainer} from '@react-navigation/native'
import AppNavigator from 'navigation/App'
import {lightTheme} from 'theme/application'
import {RelayEnvironmentProvider} from 'relay-hooks'
import {Provider} from 'react-redux'
import {PersistGate} from 'redux-persist/integration/react'
import {ThemeProvider} from 'styled-components'
import {ZoomImageProvider} from 'components/zoom'
import {navigationRef} from 'navigation/service'
import {WhisperProvider} from './components'
import store, {persistor} from './redux/store'
import SplashScreen from './screens/SplashScreen'
import environment from './relay/environment'

console.disableYellowBox = true
persistor.purge()
const App = () => {
  return (
    <Provider store={store}>
      <PersistGate persistor={persistor} loading={<SplashScreen />}>
        <RelayEnvironmentProvider environment={environment}>
          <ThemeProvider theme={lightTheme}>
            <ZoomImageProvider>
              <NavigationContainer ref={navigationRef}>
                <WhisperProvider>
                  <AppNavigator />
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
