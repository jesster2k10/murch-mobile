import React from 'react'
import {Video} from 'components'
import {StyleSheet} from 'react-native'
import {metrics} from 'theme/metrics'
import {RenderMessageVideoProps, IMessage} from 'react-native-gifted-chat'

type MessageVideoProps = RenderMessageVideoProps<IMessage> & {
  openVideoPlayer: (source: string) => void
}

// TODO: render a full sreen video modal
const MessageVideo = ({
  videoProps,
  currentMessage,
  openVideoPlayer,
}: MessageVideoProps) => {
  if (!currentMessage || !currentMessage?.video) return null
  return (
    <Video
      {...videoProps}
      style={styles.video}
      resizeMode="cover"
      src={currentMessage.video!}
      initiallyPaused
      onPress={() => openVideoPlayer(currentMessage.video!)}
    />
  )
}

const styles = StyleSheet.create({
  video: {
    width: metrics.screenWidth * 0.5,
    height: metrics.screenWidth * 0.5,
    margin: 3,
  },
})

export default MessageVideo
