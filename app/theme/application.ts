import {rfs} from 'utils/rfs'
import {fontFamilies, fonts} from './fonts'
import {colors} from './colors'
import {themeStyles} from './styles'
import {metrics} from './metrics'

export const lightTheme = {
  ...colors,
  fonts: fontFamilies,
  fontStyles: fonts,
  ...themeStyles,
  ...metrics,
  rfs,
}
