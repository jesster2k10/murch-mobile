import React, {useState} from 'react'
import {Animated, ImageProps, StyleSheet} from 'react-native'
import styled from 'styled-components/native'
import Image from 'react-native-fast-image'

type ProgressiveImageProps = Omit<ImageProps, 'source'> & {
  thumbnailUri: string
  uri: string
}

const AnimatedImage = Animated.createAnimatedComponent(Image)

const ProgressiveImage = ({
  thumbnailUri,
  uri,
  style,
  ...props
}: ProgressiveImageProps) => {
  const [thumbnailAnimation] = useState(new Animated.Value(0))
  const [imageAnimation] = useState(new Animated.Value(0))

  const onLoad = () => {
    Animated.timing(imageAnimation, {
      toValue: 1,
    }).start()
  }

  const onThumbnailLoad = () => {
    Animated.timing(thumbnailAnimation, {
      toValue: 1,
    }).start()
  }
  return (
    <Container>
      <AnimatedImage
        {...props}
        source={{uri: thumbnailUri}}
        style={style}
        blurRadius={2}
        onLoadEnd={onThumbnailLoad}
      />
      <AnimatedImage
        {...props}
        source={{uri}}
        style={[styles.imageOverlay, style]}
        onLoad={onLoad}
      />
    </Container>
  )
}

const Container = styled.View`
  background-color: lightgray;
`

const styles = StyleSheet.create({
  imageOverlay: {
    position: 'absolute',
    left: 0,
    right: 0,
    bottom: 0,
    top: 0,
  },
})

export {ProgressiveImage}
