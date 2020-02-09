/* eslint-disable react/destructuring-assignment */
import React from 'react'
import { Text, TextProps } from 'react-native'
import { fonts } from 'theme/fonts'

type HeadingProps = TextProps

export const Heading: React.FC<HeadingProps> = (props: HeadingProps) => (
  <Text {...props} style={[fonts.heading, props.style]} />
)
