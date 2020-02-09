import React from 'react'
import {Text as RNText, TextProps} from 'react-native'
import {fonts} from 'theme/fonts'

export const Text: React.FC<TextProps> = ({style, ...props}: TextProps) => (
  <RNText {...props} style={[fonts.body, style]} />
)
