import {StyleProp, ViewStyle, Platform} from 'react-native'
import {fonts} from './fonts'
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

export const tabBarOptions = {
  style: {
    ...themeStyles.borderTop,
  },
  showIcon: true,
  showLabel: false,
  activeTintColor: colors.headings,
  inactiveTintColor: colors.lightgray,
}
