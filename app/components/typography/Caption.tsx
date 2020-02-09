/* eslint-disable react/destructuring-assignment */
import React from 'react'
import {Text, TextProps} from 'react-native'
import {fonts} from 'theme/fonts'
import colors from 'theme/colors'

interface Props {
  color?: string
}

type CaptionProps = Props & TextProps

export const Caption: React.FC<CaptionProps> = ({
  color,
  style,
  ...props
}: CaptionProps) => (
  <Text
    {...props}
    style={[fonts.caption, {color: color || colors.carbon}, style]}
  />
)
