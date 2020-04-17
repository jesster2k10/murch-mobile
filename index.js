/**
 * @format
 */

import React from 'react'
import {AppRegistry} from 'react-native'
import {AppearanceProvider} from 'react-native-appearance'
import {App} from './app/App'
import {name as appName} from './app.json'

global.HTMLButtonElement = function HTMLButtonElement() {}

AppRegistry.registerComponent(appName, () => (
  <AppearanceProvider>
    <App />
  </AppearanceProvider>
))
