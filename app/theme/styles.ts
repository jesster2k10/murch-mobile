import {rfs} from 'utils/rfs'
import {colors, darkColors} from './colors'
import {fontFamilies} from './fonts'
import {metrics} from './metrics'

export type ButtonTheme =
  | 'facebook'
  | 'google'
  | 'error'
  | 'primary'
  | 'primary-contrast'
  | 'primary-light'
  | 'dark'
  | 'light'
  | 'disabled'
  | 'monochrome'
  | 'monochrome-light'
  | 'monochrome-bordered'
  | 'ios-blue'
  | 'clear'
  | 'clear-dark'
  | 'success'

export const themeStyles = {
  borderBottom: {
    borderBottomColor: colors.dirtysnow,
    borderBottomWidth: 0.5,
  },
  borderTop: {
    borderTopColor: colors.dirtysnow,
    borderTopWidth: 0.5,
  },
  borderRight: {
    borderRightColor: colors.dirtysnow,
    borderRightWidth: 0.5,
  },
  borderLeft: {
    borderLeftColor: colors.dirtysnow,
    borderLeftWidth: 0.5,
  },
  border: {
    borderColor: colors.dirtysnow,
    borderWidth: 0.5,
  },
  tabBar: {
    backgroundColor: 'white',
    height: metrics.tabBarHeight,
  },
  tabBarIndicator: {
    backgroundColor: colors.headings,
  },
  tabBarTitle: {
    fontFamily: fontFamilies.medium,
    fontSize: rfs(11),
  },
  padded: {
    paddingHorizontal: metrics.containerPadding,
  },
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: metrics.containerPadding,
  },
}

export const darkThemeStyles = {
  ...themeStyles,
  tabBar: {
    ...themeStyles.tabBar,
    backgroundColor: colors.darkbackground,
  },
  tabBarIndicator: {
    backgroundColor: colors.light,
  },
  tabBarTitle: {
    ...themeStyles.tabBarTitle,
    color: 'white',
  },
  borderBottom: {
    ...themeStyles.borderBottom,
    borderBottomColor: darkColors.borderColor,
  },
  borderTop: {
    ...themeStyles.borderTop,
    borderTopColor: darkColors.borderColor,
  },
  borderLeft: {
    ...themeStyles.borderLeft,
    borderLeftColor: darkColors.borderColor,
  },
  borderRight: {
    ...themeStyles.borderRight,
    borderRightColor: darkColors.borderColor,
  },
  border: {
    ...themeStyles.border,
    borderColor: darkColors.borderColor,
  },
}

export const buttonThemes: Record<
  ButtonTheme,
  {
    color: string
    background: string
    style?: any
  }
> = {
  facebook: {
    color: 'white',
    background: 'rgb(60,90,151)',
  },
  google: {
    color: 'rgb(252,97,86)',
    background: 'rgb(255,234,238)',
  },
  error: {
    color: 'rgb(252,97,86)',
    background: 'rgb(255,234,238)',
  },
  success: {
    color: 'white',
    background: colors.success,
  },
  primary: {
    color: 'white',
    background: colors.headings,
  },
  'primary-contrast': {
    color: 'rgb(21,126,251)',
    background: 'rgb(229,242,254)',
  },
  'primary-light': {
    color: 'white',
    background: colors.lightHeadings,
  },
  dark: {
    color: 'white',
    background: 'black',
  },
  light: {
    color: 'rgba(0, 0, 0, 0.7)',
    background: 'rgba(0, 0, 0, 0.1)',
  },
  disabled: {
    color: 'gray',
    background: 'rgba(0, 0, 0, 0.1)',
  },
  monochrome: {
    background: 'white',
    color: colors.text,
  },
  'monochrome-bordered': {
    background: 'white',
    color: colors.text,
    style: {
      borderWidth: 0.5,
      borderRadius: 5,
      borderColor: colors.extraLightGray,
    },
  },
  'monochrome-light': {
    color: 'white',
    background: 'transparent',
    style: {
      padding: 0,
    },
  },
  'ios-blue': {
    background: colors.iosblue,
    color: 'white',
  },
  clear: {
    background: 'transparent',
    color: 'white',
  },
  'clear-dark': {
    background: 'transparent',
    color: 'black',
  },
}

export const darkButtonThemes = {
  ...buttonThemes,
  'monochrome-bordered': {
    ...buttonThemes['monochrome-bordered'],
    background: colors.darkbackgroundLight,
    color: 'white',
    style: {
      ...buttonThemes['monochrome-bordered'].style,
      borderColor: darkColors.borderColor,
    },
  },
  monochrome: {
    ...buttonThemes['monochrome-bordered'],
    background: colors.darkbackgroundLight,
    color: 'white',
    style: {
      ...buttonThemes['monochrome-bordered'].style,
      borderColor: darkColors.borderColor,
    },
  },
  'clear-dark': {
    background: 'transparent',
    color: 'white',
  },
  dark: {
    color: 'white',
    background: darkColors.backgroundDark,
    style: {
      ...buttonThemes['monochrome-bordered'].style,
      borderColor: darkColors.borderColor,
    },
  },
}
