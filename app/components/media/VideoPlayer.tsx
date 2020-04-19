import React, {memo} from 'react'
import Modal from 'react-native-modal'
import {StyleSheet} from 'react-native'
import styled from 'styled-components/native'
import {PinchGestureHandler, State} from 'react-native-gesture-handler'
import {onGestureEvent, timing} from 'react-native-redash'
import Animated, {Easing} from 'react-native-reanimated'
import Video, {VideoProps} from './Video'

const {Value, eq, multiply, cond} = Animated

type VideoPlayerProps = VideoProps & {
  visible: boolean
  onClose: () => void
}

const VideoPlayer = ({visible, onClose, ...props}: VideoPlayerProps) => {
  const state = new Value(State.UNDETERMINED)
  const opacity = new Value(0.9)
  const gestureScale = new Value(1)
  const gestureHandler = onGestureEvent({
    state,
    scale: gestureScale,
  })
  const backdropOpacity = cond(
    eq(state, State.ACTIVE),
    multiply(gestureScale, 1),
    timing({from: opacity, to: 1}),
  )
  const scale = cond(
    eq(state, State.END),
    timing({
      from: gestureScale,
      to: 1,
      duration: 250,
      easing: Easing.inOut(Easing.ease),
    }),
    gestureScale,
  )

  const backdrop = <Backdrop style={{opacity: backdropOpacity}} />

  return (
    <Modal
      isVisible={visible}
      style={styles.modal}
      swipeDirection="down"
      backdropOpacity={1}
      onSwipeComplete={onClose}
      customBackdrop={backdrop}>
      <Content>
        <PinchGestureHandler {...gestureHandler}>
          <Player
            style={[
              {
                transform: [{scale}],
              },
            ]}>
            <Video
              style={styles.video}
              initiallyPaused={false}
              {...props}
              resizeMode="cover"
            />
          </Player>
        </PinchGestureHandler>
      </Content>
    </Modal>
  )
}

const Backdrop = styled(Animated.View)`
  background-color: black;
  flex: 1;
`

const Content = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
`

const Player = styled(Animated.View)<any>`
  width: ${({theme}) => theme.screenWidth}px;
  height: ${({theme, height}) => height || theme.screenWidth}px;
`

const styles = StyleSheet.create({
  modal: {
    margin: 0,
  },
  video: {
    width: '100%',
    height: '100%',
  },
})

export default memo(VideoPlayer)
