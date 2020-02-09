import React from 'react'
import {View, ViewProps} from 'react-native'
import {themeStyles} from 'theme'

type ContainerProps = ViewProps & {
  padding?: 'none' | number
}

export const Container: React.FC<ContainerProps> = ({
  padding,
  style,
  ...props
}: ContainerProps) => {
  const paddingAmount = typeof padding === 'string' ? 0 : padding
  return (
    <View
      {...props}
      style={[themeStyles.container, style, {padding: paddingAmount}]}
    />
  )
}
