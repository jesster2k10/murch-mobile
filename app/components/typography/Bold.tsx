/* eslint-disable react/destructuring-assignment */
import React from 'react'
import {Text, TextProps} from 'react-native'
import {fonts} from 'theme/fonts'

export const Bold: React.FC<TextProps> = ({style, ...props}: TextProps) => (
  <Text {...props} style={[fonts.bold, style]} />
)
