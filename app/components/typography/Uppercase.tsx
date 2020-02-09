/* eslint-disable react/destructuring-assignment */
import React from 'react'
import {Animated, TextProps, StyleProp, TextStyle} from 'react-native'
import {fonts} from 'theme/fonts'

interface Props {
  style?: StyleProp<TextStyle>
}

type UppercaseProps = Props & TextProps

export const Uppercase: React.FC<UppercaseProps> = (props: UppercaseProps) => (
  <Animated.Text
    {...props}
    style={[fonts.captionUppercase, props.style as any]}
  />
)
