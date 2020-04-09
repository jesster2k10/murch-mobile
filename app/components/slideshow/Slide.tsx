import React from 'react'
import {StyleSheet, Image, ImageSourcePropType} from 'react-native'

export interface SlideProps {
  image: ImageSourcePropType
  width?: number
  height?: number
  title?: string
  subtitle?: string
}

const Slide = ({image, width, height}: SlideProps) => {
  return <Image source={image} style={[styles.image, {width, height}]} />
}

const styles = StyleSheet.create({
  image: {
    width: '100%',
    height: '100%',
    ...StyleSheet.flatten(StyleSheet.absoluteFillObject),
  },
})

export default Slide
