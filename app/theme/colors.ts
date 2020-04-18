export const baseColors = {
  blue: '#0032FF',
  fuschia: '#ff236a',
  green: '#2ec973',
  red: '#ff5151',
  yellow: '#ffc212',
  purple: 'rgb(134, 65, 244)',
  nightsky: '#1c2c41',
  eveningsky: '#2f4258',
  granite: '#3d4858',
  carbon: '#8392a5',
  steel: '#c0ccda',
  dirtysnow: '#E5E9F2',
  snow: '#F7F9FE',
  white: '#FFF',
  lightgray: '#D3D3D3',
  extraLightGray: '#dedede',
  placeholder: '#ababb0',
  iosblue: '#147EFB',
  light: 'rgba(248, 248, 248, 0.9)',
}

const colors = {
  ...baseColors,
  danger: 'rgb(252,97,86)',
  dangerBackground: 'rgb(255,234,238)',
  primary: 'rgb(14,122,254)',
  primaryLight: ' rgb(229,242,254)',
  emptyStar: 'gray',
  star: baseColors.eveningsky,
  text: 'black',
  borderColor: baseColors.dirtysnow,
  blankColor: 'lightgray',

  // Theme colors
  primaryDark: baseColors.blue,
  primaryBorder: '#052FDD',
  accent: baseColors.fuschia,
  success: baseColors.green,
  dangerDark: baseColors.red,
  secondary: baseColors.purple,
  headings: '#0e1111',
  lightHeadings: 'rgba(14, 17, 17, 0.8)',
  paragraphs: '#0e1111',
  background: baseColors.white,
  backgroundAlt: baseColors.snow,
  backgroundContrast: baseColors.dirtysnow,
  header: baseColors.white,
  accentdisabled: baseColors.dirtysnow,
  darkbackground: 'rgb(22, 22, 22)',
  darkbackgroundLight: 'rgb(28, 28, 28)',
  darkerbackground: 'rgb(16, 16, 16)',
  darkborder: 'rgb(0, 0, 0, 1)',
}

const darkColors = {
  ...colors,
  background: colors.darkbackground,
  backgroundAlt: colors.darkbackgroundLight,
  backgroundDark: colors.darkerbackground,
  header: colors.darkbackground,
  paragraphs: 'white',
  borderColor: 'rgba(255, 255, 255, 0.1)',
  headings: 'white',
  blankColor: 'rgb(28, 28, 28)',
  text: 'white',
}

export default colors
export {colors}
export {darkColors}
