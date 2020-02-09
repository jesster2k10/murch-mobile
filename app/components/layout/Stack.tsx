import React from 'react'
import {View, ViewProps, StyleSheet} from 'react-native'

type StackProps = ViewProps & {
  justify?:
    | 'space-between'
    | 'center'
    | 'space-around'
    | 'space-evenly'
    | 'flex-start'
    | 'flex-end'
}

export const HStack = (props: StackProps) => (
  <View
    {...props}
    style={[styles.hStack, props.style, {justifyContent: props.justify}]}
  />
)

export const VStack = (props: StackProps) => (
  <View
    {...props}
    style={[styles.vStack, props.style, {justifyContent: props.justify}]}
  />
)

const styles = StyleSheet.create({
  hStack: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
  vStack: {
    flexDirection: 'column',
    justifyContent: 'flex-start',
  },
})

HStack.defaultProps = {
  justify: 'flex-start',
}

VStack.defaultProps = {
  justify: 'flex-start',
}
