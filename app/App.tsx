import 'config/register'
import React, {useState, useEffect} from 'react'
import {NavigationContainer, useLinking} from '@react-navigation/native'
import AppNavigator from 'navigation/App'
import {lightTheme, darkTheme} from 'theme/application'
import {RelayEnvironmentProvider} from 'relay-hooks'
import {Provider} from 'react-redux'
import {PersistGate} from 'redux-persist/integration/react'
import {ThemeProvider} from 'styled-components'
import {ZoomImageProvider} from 'components/zoom'
import {navigationRef} from 'navigation/service'
import {useColorScheme} from 'react-native-appearance'
import {WEBSITE_URL} from 'react-native-dotenv'
import {WhisperProvider} from './components'
import store, {persistor} from './redux/store'
import SplashScreen from './screens/SplashScreen'
import environment from './relay/environment'

const App = () => {
  const {getInitialState} = useLinking(navigationRef, {
    prefixes: [WEBSITE_URL, 'murch://'],
  })
  const scheme = useColorScheme()
  const theme = scheme === 'light' ? lightTheme : darkTheme

  const [isReady, setIsReady] = useState(false)
  const [initialState, setInitialState] = useState<any>()

  useEffect(() => {
    Promise.race([
      getInitialState(),
      new Promise((resolve) =>
        // Timeout in 150ms if `getInitialState` doesn't resolve
        // Workaround for https://github.com/facebook/react-native/issues/25675
        setTimeout(resolve, 150),
      ),
    ])
      .catch((e) => {
        console.error(e)
      })
      .then((state) => {
        if (state !== undefined) {
          setInitialState(state)
        }

        setIsReady(true)
      })
  }, [getInitialState])

  if (!isReady) {
    return <SplashScreen />
  }

  return (
    <Provider store={store}>
      <PersistGate persistor={persistor} loading={<SplashScreen />}>
        <RelayEnvironmentProvider environment={environment}>
          <ThemeProvider theme={theme}>
            <ZoomImageProvider>
              <NavigationContainer
                initialState={initialState}
                ref={navigationRef}>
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
