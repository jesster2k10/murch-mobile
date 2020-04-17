import {rfs} from 'utils/rfs'
import {fontFamilies, fonts, darkFonts} from './fonts'
import {colors, darkColors} from './colors'
import {themeStyles, darkThemeStyles} from './styles'
import {metrics} from './metrics'

const lightTheme = {
  ...colors,
  fonts: fontFamilies,
  fontStyles: fonts,
  ...themeStyles,
  ...metrics,
  rfs,
}

const darkTheme = {
  ...lightTheme,
  ...darkColors,
  fontStyles: darkFonts,
  ...darkThemeStyles,
}

export {darkTheme}
export {lightTheme}
