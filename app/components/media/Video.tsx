import React, {useState, memo} from 'react'
import {TouchableOpacity} from 'react-native'
import RNVideo, {VideoProperties} from 'react-native-video'
import {Icon} from 'components/layout/Icon'
import styled from 'styled-components/native'

export type VideoProps = Omit<VideoProperties, 'paused' | 'source'> & {
  initiallyPaused?: boolean
  src: string
  onPress?: () => void
}

const Video = ({
  initiallyPaused = true,
  repeat = true,
  src,
  onPress,
  ...props
}: VideoProps) => {
  const [paused, setPaused] = useState(initiallyPaused)
  console.log(src)
  const togglePause = () => {
    setPaused(!paused)
  }
  const handlePress = () => {
    if (onPress) {
      onPress()
    } else {
      togglePause()
    }
  }

  return (
    <TouchableOpacity activeOpacity={0.9} onPress={handlePress}>
      <Overlay>
        <PlayButton type="fa5" icon={paused ? 'play' : 'pause'} />
      </Overlay>
      <RNVideo {...props} source={{uri: src}} paused={paused} repeat={repeat} />
    </TouchableOpacity>
  )
}

const Overlay = styled.View`
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  z-index: 100;
  justify-content: flex-start;
  align-items: flex-end;
`

const PlayButton = styled(Icon)`
  font-size: ${({theme}) => theme.rfs(14)}px;
  margin: 10px;
`

export default memo(Video)
