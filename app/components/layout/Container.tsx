import React from 'react'
import {View, ViewProps} from 'react-native'
import {themeStyles, metrics} from 'theme'

type ContainerProps = ViewProps & {
  padding?: 'none' | 'container' | number
}

export const Container: React.FC<ContainerProps> = ({
  padding,
  style,
  ...props
}: ContainerProps) => {
  const paddingAmount = (() => {
    if (padding === 'none') return 0
    if (padding === 'container') return metrics.containerPadding
    return padding
  })()
  return (
    <View
      {...props}
      style={[themeStyles.container, style, {padding: paddingAmount}]}
    />
  )
}
