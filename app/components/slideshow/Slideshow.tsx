import React, {useState, useEffect} from 'react'
import {View, Animated, Easing, StyleSheet, StatusBar} from 'react-native'
import get from 'lodash/get'
import {KenBurns} from '../animation'

type Slide = {
  key: string
  image: ImageSourcePropType
  tint?: 'light' | 'dark'
}

interface SlideshowProps {
  slides: Slide[]
  height: number
  stillDuration?: number
  fadeDuration?: number
  index: number
  onChangeIndex: (index: number) => void
  kenBurns?: boolean
}

const Slideshow = ({
  slides,
  height,
  fadeDuration = 200,
  index,
  onChangeIndex,
  stillDuration = 1000 * 5,
  kenBurns = true,
}: SlideshowProps) => {
  const [animation] = useState(new Animated.Value(1))
  const maxIndex = slides.length - 1

  useEffect(() => {
    wait(hide)
  }, [])

  const wait = (callback: Animated.EndCallback) => {
    Animated.delay(stillDuration).start(callback)
  }

  const animate = (toValue: number, callback?: Animated.EndCallback) => {
    Animated.timing(animation, {
      toValue,
      duration: fadeDuration,
      easing: Easing.circle,
      useNativeDriver: true,
    }).start(callback)
  }

  const changeSlide = () => {
    const newIndex = index + 1 > maxIndex ? 0 : index + 1
    onChangeIndex(newIndex)
    wait(() => show())
  }

  const show = (callback?: Animated.EndCallback) => {
    animate(1, callback)
  }

  const hide = () => {
    animate(0, changeSlide)
  }

  return (
    <View style={[styles.container, {height}]}>
      {slides.map((slide, i) => {
        const isActive = i === index
        const isHidden = index >= i
        const opacity = animation.interpolate({
          inputRange: [0, 1],
          outputRange: isHidden ? [0, 1] : [1, 1],
        })
        return (
          <KenBurns
            key={slide.key || i}
            animate={kenBurns}
            style={[
              styles.slide,
              isActive ? styles.foregroundSlide : styles.backgroundSlide,
              {opacity},
              {zIndex: 100 - i},
            ]}>
            <Animated.Image source={slide.image} style={styles.slideImage} />
          </KenBurns>
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    overflow: 'hidden',
  },
  slide: {
    ...StyleSheet.flatten(StyleSheet.absoluteFillObject),
  },
  foregroundSlide: {
    zIndex: 100,
  },
  slideImage: {
    width: '100%',
    height: '100%',
    alignItems: 'stretch',
  },
  backgroundSlide: {
    zIndex: 99,
  },
})

export default Slideshow
