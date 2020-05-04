/* eslint-disable react/no-array-index-key */
import React from 'react'
import {Text} from 'react-native-svg'
import {fontFamilies} from 'theme'
import {rfs} from 'theme/rfs'

export const createLabels = (input: number[]) => ({
  x,
  y,
  bandwidth,
  data,
}: any) => {
  const CUT_OFF = Math.max(...input)
  return data.map((value: number, index: number) => (
    <Text
      key={`${value}--${index}`}
      x={x(index) + bandwidth / 2}
      y={value < CUT_OFF ? y(value) - 10 : y(value) + 15}
      fill={value >= CUT_OFF ? 'white' : 'black'}
      {...style}>
      {`€${value}`}
    </Text>
  ))
}

const style: any = {
  fontFamily: fontFamilies.bold,
  alignmentBaseline: 'middle',
  textAnchor: 'middle',
  fontSize: rfs(9),
}
