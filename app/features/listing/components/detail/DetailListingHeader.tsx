import React, {useEffect} from 'react'
import {Animated, StyleSheet} from 'react-native'
import {useNavigation} from '@react-navigation/native'
import {useHeaderHeight} from '@react-navigation/stack'
import {HEIGHT} from 'components/listings/item/ListingItemMedia'
import {headerTitleStyle} from 'theme'

interface DetailListingHeaderProps {
  scrollY: Animated.Value
}

const DetailListingHeader = ({scrollY}: DetailListingHeaderProps) => {
  const {setOptions} = useNavigation()
  const headerHeight = useHeaderHeight()
  const distance = HEIGHT + headerHeight
  const backgroundColor = scrollY.interpolate({
    inputRange: [distance * 0.6, distance],
    outputRange: ['transparent', 'white'],
    extrapolate: 'clamp',
  })
  const titleTranslateY = scrollY.interpolate({
    inputRange: [distance / 2, distance],
    outputRange: [40, 0],
    extrapolateRight: 'clamp',
  })
  const titleOpacity = scrollY.interpolate({
    inputRange: [distance / 2, distance],
    outputRange: [0, 1],
    extrapolate: 'clamp',
  })

  useEffect(() => {
    setOptions({
      headerTransparent: true,
      headerBackground: () => (
        <Animated.View
          style={[StyleSheet.absoluteFillObject, {backgroundColor}]}
        />
      ),
      headerTitleStyle: {
        ...headerTitleStyle,
        transform: [{translateY: titleTranslateY}],
        opacity: titleOpacity,
      },
    })
  }, [backgroundColor, titleTranslateY, titleOpacity])

  return null
}

export default DetailListingHeader
