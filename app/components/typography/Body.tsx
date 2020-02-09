import React from 'react'
import {Text, TextProps} from 'react-native'
import {fonts} from 'theme/fonts'

export const Body: React.FC<TextProps> = ({style, ...props}: TextProps) => (
  <Text {...props} style={[fonts.paragraph, style]} />
)
