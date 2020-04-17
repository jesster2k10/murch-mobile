import {StyleProp, ViewStyle, Platform} from 'react-native'
import {ifIphoneX} from 'react-native-iphone-x-helper'
import {fonts, fontFamilies} from './fonts'
import {themeStyles, darkThemeStyles} from './styles'
import {colors, darkColors} from './colors'
import {metrics} from './metrics'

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

export const tabBarOptions: any = {
  style: {
    ...themeStyles.borderTop,
    marginBottom: ifIphoneX(-15, undefined),
  },
  labelStyle: {
    fontFamily: fontFamilies.regular,
    fontSize: 18,
  },
  showIcon: true,
  showLabel: false,
  activeTintColor: colors.headings,
  inactiveTintColor: colors.lightgray,
  itemOuterSpace: {
    horizontal: metrics.selectDevice({
      xsmall: 0,
      small: 3,
      normal: 8,
      default: 12,
    }),
    vertical: ifIphoneX(8, 8),
  },
}

export default {
  dark: {
    tabBarOptions: {
      ...tabBarOptions,
      style: {
        backgroundColor: colors.darkbackground,
        ...darkThemeStyles.borderBottom,
      },
    },
    headerStyle: {
      ...headerStyle,
      backgroundColor: colors.darkbackground,
      borderBottomColor: darkColors.borderColor,
    },
    headerTitleStyle: {
      ...headerTitleStyle,
      color: 'white',
    },
  },
  light: {
    tabBarOptions,
    headerStyle,
    headerTitleStyle,
  },
}
