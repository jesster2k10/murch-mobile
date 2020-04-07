import React, {useEffect} from 'react'
import {Animated, StyleSheet} from 'react-native'
import {useNavigation} from '@react-navigation/native'
import {HEIGHT} from 'components/listings/item/ListingItemMedia'
import {headerTitleStyle} from 'theme/'

interface DetailListingHeaderProps {
  scrollY: Animated.Value
}

const DetailListingHeader = ({scrollY}: DetailListingHeaderProps) => {
  const {setOptions} = useNavigation()
  const backgroundColor = scrollY.interpolate({
    inputRange: [HEIGHT * 0.6, HEIGHT],
    outputRange: ['transparent', 'white'],
    extrapolate: 'clamp',
  })
  const titleTranslateY = scrollY.interpolate({
    inputRange: [HEIGHT / 2, HEIGHT],
    outputRange: [40, 0],
    extrapolateRight: 'clamp',
  })
  const titleOpacity = scrollY.interpolate({
    inputRange: [HEIGHT / 2, HEIGHT],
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
