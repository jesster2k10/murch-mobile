/* eslint-disable react/destructuring-assignment */
import React from 'react'
import {Text, TextProps} from 'react-native'
import {fonts} from 'theme/fonts'

interface Props {
  color?: string
  style?: any
  bold?: boolean
}

type TitleProps = Props & TextProps

export const Title: React.FC<TitleProps> = (props: TitleProps) => (
  <Text {...props} style={[fonts.title, props.style]} />
)
