import 'react-native-gesture-handler'
import './moment'
import './screen'
import './stripe'
import {YellowBox} from 'react-native'
import {fonts} from 'theme'
import {GiphyUi} from 'react-native-giphy-ui'
import ProgressHUD from './native/ProgressHUD'

console.disableYellowBox = false
YellowBox.ignoreWarnings([
  'Expected style',
  'Warning: TimePickerAndroid',
  'Warning: StatusBarIOS',
  'Warning: ImagePickerIOS',
  'Warning: PushNotificationIOS',
  'Warning: DatePickerAndroid',
  'Warning: AsyncStorage',
  'Warning: Slider',
  'Require cycle: node_modules',
  'Module RNGiphyCache requires',
  'Module GiphyMediaView',
  'Module RNBubble',
  'Warning: React.createFactory()',
])

ProgressHUD.setFont(fonts.small.fontFamily, fonts.small.fontSize)
ProgressHUD.setMaskType('black')
ProgressHUD.setMinimumDismissTimeInterval(2)

GiphyUi.configure('3J3p8JTS5bRnjcPpwckCowhe5BC5PHom')
