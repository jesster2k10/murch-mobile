import {rfs} from 'theme/rfs'
import {Platform} from 'react-native'
import {colors} from './colors'

export const fontFamilies = {
  bold: Platform.OS === 'ios' ? 'Apercu-Bold' : 'Apercu Bold',
  medium: Platform.OS === 'ios' ? 'Apercu-Medium' : 'Apercu Medium',
  regular: Platform.OS === 'ios' ? 'Apercu-Regular' : 'Apercu Regular',
  boldHeading: Platform.OS === 'ios' ? 'Apercu-Bold' : 'Apercu Bold',
  light: 'Apercu-Light',
}

export const fontSizes = {
  body: 16,
  small: rfs(11),
  caption: rfs(11),
  largeTitle: rfs(34),
  navigation: rfs(18),
  heading: rfs(24),
  subHeading: rfs(18),
  smallHeading: rfs(16),
  title: rfs(20),
  button: rfs(16),
}

const baseBodyStyle = {
  fontFamily: fontFamilies.regular,
  color: colors.paragraphs,
}

const baseTitleStyle = {
  fontFamily: fontFamilies.bold,
  color: colors.headings,
}

export const fonts = {
  body: {
    ...baseBodyStyle,
    fontSize: fontSizes.body,
  },
  paragraph: {
    ...baseBodyStyle,
    fontSize: fontSizes.body,
    lineHeight: 24,
  },
  bold: {
    ...baseBodyStyle,
    fontFamily: fontFamilies.bold,
    fontSize: fontSizes.body,
  },
  boldSmall: {
    ...baseBodyStyle,
    fontFamily: fontFamilies.medium,
    fontSize: fontSizes.small,
  },
  medium: {
    ...baseBodyStyle,
    fontFamily: fontFamilies.medium,
    fontSize: fontSizes.body,
  },
  mediumSmall: {
    ...baseBodyStyle,
    fontFamily: fontFamilies.medium,
    fontSize: fontSizes.small,
  },
  caption: {
    ...baseBodyStyle,
    fontFamily: fontFamilies.regular,
    fontSize: fontSizes.caption,
    color: colors.carbon,
  },
  captionUppercase: {
    ...baseBodyStyle,
    fontFamily: fontFamilies.medium,
    fontSize: fontSizes.caption,
    color: 'grey',
    textTransform: 'uppercase',
  },
  small: {
    ...baseBodyStyle,
    fontSize: fontSizes.small,
    lineHeight: fontSizes.small * 1.5,
  },
  input: {
    ...baseBodyStyle,
    fontSize: rfs(11),
  },
  smallTitle: {
    ...baseTitleStyle,
    fontFamily: fontFamilies.medium,
    fontSize: fontSizes.body,
  },
  largeTitle: {
    ...baseTitleStyle,
    fontSize: fontSizes.largeTitle,
    fontFamily: fontFamilies.boldHeading,
  },
  heading: {
    ...baseTitleStyle,
    fontSize: fontSizes.heading,
    lineHeight: fontSizes.heading * 1.5,
    fontFamily: fontFamilies.boldHeading,
  },
  subHeading: {
    ...baseTitleStyle,
    fontSize: fontSizes.subHeading,
    fontFamily: fontFamilies.boldHeading,
  },
  smallHeading: {
    ...baseTitleStyle,
    fontSize: fontSizes.smallHeading,
    fontFamily: fontFamilies.boldHeading,
  },
  title: {
    ...baseTitleStyle,
    fontSize: fontSizes.title,
    fontFamily: fontFamilies.boldHeading,
  },
  navigation: {
    ...baseTitleStyle,
    fontSize: 17,
    fontFamily: fontFamilies.boldHeading,
  },
}

export const darkFonts = Object.entries(fonts).reduce(
  (initial: any, [key, value]) => {
    const color = key.includes('caption') ? 'rgba(255, 255, 255, 0.6)' : 'white'
    return {
      ...initial,
      [key]: {
        ...value,
        color,
      },
    }
  },
  {},
)
