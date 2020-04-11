import {fonts} from 'theme'
import ProgressHUD from '../../lib/native/ProgressHUD'

ProgressHUD.setFont(fonts.small.fontFamily, fonts.small.fontSize)
ProgressHUD.setMaskType('black')
ProgressHUD.setMinimumDismissTimeInterval(2)
