import {fontFamilies as fonts} from './fonts'
import {colors} from './colors'
import {themeStyles} from './styles'
import {metrics} from './metrics'

export const lightTheme = {
  ...colors,
  fonts,
  ...themeStyles,
  ...metrics,
}
