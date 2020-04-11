import {StyleProp, ViewStyle, Platform} from 'react-native'
import {BottomTabBarOptions} from '@react-navigation/bottom-tabs'
import {ifIphoneX} from 'react-native-iphone-x-helper'
import {fonts, fontFamilies} from './fonts'
import {themeStyles} from './styles'
import {colors} from './colors'

export const headerStyle: StyleProp<ViewStyle> = {
  ...themeStyles.borderBottom,
  elevation: 0,
  shadowOpacity: 0,
}

export const headerTitleStyle: any = {
  ...Platform.select({
    android: {
      textAlign: 'center',
      alignSelf: 'center',
      justifyContent: 'center',
      flex: 1,
    },
  }),
  ...fonts.navigation,
}

export const tabBarOptions: BottomTabBarOptions = {
  style: {
    ...themeStyles.borderTop,
    paddingBottom: ifIphoneX(12.5, 0),
  },
  labelStyle: {
    fontFamily: fontFamilies.regular,
    fontSize: 18,
  },
  showIcon: true,
  showLabel: false,
  activeTintColor: colors.headings,
  inactiveTintColor: colors.lightgray,
}
