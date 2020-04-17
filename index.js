/**
 * @format
 */

import {AppRegistry} from 'react-native'
import {name as appName} from './app.json'
import Root from './app/Root'

global.HTMLButtonElement = function HTMLButtonElement() {}

AppRegistry.registerComponent(appName, () => Root)
