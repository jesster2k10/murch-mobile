/**
 * @format
 */

import {AppRegistry} from 'react-native'
import {App} from './app/App'
import {name as appName} from './app.json'

global.HTMLButtonElement = function HTMLButtonElement() {}

AppRegistry.registerComponent(appName, () => App)
