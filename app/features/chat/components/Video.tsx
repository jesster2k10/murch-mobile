import React from 'react'
import {Video} from 'components'
import {RenderMessageVideoProps, IMessage} from 'react-native-gifted-chat'
import {StyleSheet} from 'react-native'
import {metrics} from 'theme/metrics'

// TODO: render a full sreen video modal
export const renderMessageVideo = ({
  videoProps,
  currentMessage,
}: RenderMessageVideoProps<IMessage>) => {
  if (!currentMessage || !currentMessage?.video) return null
  return (
    <Video
      {...videoProps}
      style={styles.video}
      resizeMode="cover"
      src={currentMessage.video!}
      initiallyPaused
    />
  )
}

const styles = StyleSheet.create({
  video: {
    width: metrics.screenWidth * 0.5,
    height: metrics.screenWidth * 0.5,
    margin: 3,
  }
})