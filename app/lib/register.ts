import 'react-native-gesture-handler'
import './moment'
import './screen'
import './stripe'
import {fonts} from 'theme'
import ProgressHUD from './native/ProgressHUD'

console.disableYellowBox = false

ProgressHUD.setFont(fonts.small.fontFamily, fonts.small.fontSize)
ProgressHUD.setMaskType('black')
ProgressHUD.setMinimumDismissTimeInterval(2)
