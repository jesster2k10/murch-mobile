import {lightTheme} from 'theme/application'

type ThemeInterface = typeof lightTheme

declare module 'styled-components' {
  interface DefaultTheme extends ThemeInterface {}
}
