import {Dimensions} from 'react-native'
import {getStatusBarHeight, ifIphoneX} from 'react-native-iphone-x-helper'
import {selectDevice, getDeviceSize} from 'utils/deviceSize'

const {width, height} = Dimensions.get('window')

export const device = () => {
  switch (height) {
    case 1136:
      return 'iPhone5'
    case 1334:
      return 'iPhone6'
    case 1920:
    case 2208:
      return 'iPhone6+'
    case 2436:
      return 'iPhoneX'
    case 2688:
      return 'iPhoneXsMax'
    case 1792:
      return 'iPhone11'
    default:
      return 'unknown'
  }
}

export const metrics = {
  containerPadding: 15,
  screenWidth: width,
  screenHeight: height,
  ifIphoneX,
  getStatusBarHeight,
  tabBarHeight: 48,
  deviceSize: getDeviceSize(),
  selectDevice,
}
