import {Platform} from 'react-native'
import {metrics} from 'theme'
import {getStatusBarHeight} from 'react-native-iphone-x-helper'

export const getHeaderHeight = (): number => {
  const {screenWidth, screenHeight} = metrics
  const isLandscape = screenWidth > screenHeight

  let headerHeight

  if (Platform.OS === 'ios') {
    // @ts-ignore
    if (isLandscape && !Platform.isPad) {
      headerHeight = 32
    } else {
      headerHeight = 44
    }
  } else if (Platform.OS === 'android') {
    headerHeight = 56
  } else {
    headerHeight = 64
  }

  return headerHeight + getStatusBarHeight(true)
}
