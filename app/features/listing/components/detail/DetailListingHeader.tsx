import React, {useEffect} from 'react'
import {Animated, StyleSheet} from 'react-native'
import {useNavigation} from '@react-navigation/native'
import {useHeaderHeight} from '@react-navigation/stack'
import {HEIGHT} from 'components/listings/item/ListingItemMedia'
import {useTheme} from 'styled-components'
import {useNavigationStyles} from 'hooks'

interface DetailListingHeaderProps {
  scrollY: Animated.Value
}

const DetailListingHeader = ({scrollY}: DetailListingHeaderProps) => {
  const {setOptions} = useNavigation()
  const {header} = useTheme()
  const headerHeight = useHeaderHeight()
  const {headerTitleStyle} = useNavigationStyles()
  const distance = HEIGHT + headerHeight
  const backgroundColor = scrollY.interpolate({
    inputRange: [distance * 0.6, distance],
    outputRange: ['transparent', header],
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
