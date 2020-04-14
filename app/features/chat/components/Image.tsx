import React from 'react'
import {StyleSheet} from 'react-native'
import {
  RenderMessageImageProps,
  IMessage,
  MessageImage,
} from 'react-native-gifted-chat'
import {metrics} from 'theme'

export const renderMessageImage = (
  props: RenderMessageImageProps<IMessage>,
) => {
  return <MessageImage {...props} imageStyle={styles.image} />
}

const styles = StyleSheet.create({
  image: {
    borderRadius: 0,
    width: metrics.screenWidth * 0.5,
    height: metrics.screenWidth * 0.5,
  },
})
