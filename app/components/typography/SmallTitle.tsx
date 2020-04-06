/* eslint-disable react/destructuring-assignment */
import React from 'react'
import {Text, TextProps} from 'react-native'
import {fonts} from 'theme/fonts'

interface Props {
  color?: string
  style?: any
  bold?: boolean
}

type SmallTitleProps = Props & TextProps

export const SmallTitle: React.FC<SmallTitleProps> = (
  props: SmallTitleProps,
) => <Text {...props} style={[fonts.smallTitle, props.style]} />
