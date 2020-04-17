import React from 'react'
import {Rect as ContentRect} from 'react-content-loader/native'
import {RectProps} from 'react-native-svg'
import {useColorScheme} from 'react-native-appearance'

const Rect = (props: RectProps) => {
  const {fill} = props
  const scheme = useColorScheme()
  const color = scheme === 'dark' ? 'rgb(28, 28, 28)' : fill

  return <ContentRect {...props} fill={color} />
}

export default Rect
