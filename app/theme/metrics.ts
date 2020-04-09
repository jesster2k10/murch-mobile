import {Dimensions} from 'react-native'
import {getStatusBarHeight, ifIphoneX} from 'react-native-iphone-x-helper'

const {width, height} = Dimensions.get('window')

export const metrics = {
  containerPadding: 15,
  screenWidth: width,
  screenHeight: height,
  ifIphoneX,
  getStatusBarHeight,
  tabBarHeight: 48,
}
