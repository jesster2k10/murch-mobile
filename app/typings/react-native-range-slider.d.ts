declare module 'react-native-range-slider' {
  import React, {PureComponent} from 'react'
  import {NativeSyntheticEvent} from 'react-native'

  export interface RangeSliderProps {
    disableRange?: boolean
    minValue?: number
    maxValue?: number
    selectedMinimum?: number
    selectedMaximum?: number
    onChange: NativeSyntheticEvent<{
      selectedMinimum: number
      selectedMaximum: number
    }>
    tintColor?: string
    handleColor?: string
    handleBorderColor?: string
    handleBorderWidth?: number
    tintColorBetweenHandles?: string
    minLabelColor?: string
    maxLabelColor?: string
    lineHeight?: number
    prefix?: string
    suffix?: string
    hideLabels?: boolean
    style?: object
  }

  class RangeSlider extends PureComponent<RangeSliderProps> {}
  export default RangeSlider
}
