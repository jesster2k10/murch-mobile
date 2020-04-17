import React, {useState, useEffect} from 'react'
import {View, Animated, StyleSheet, StyleProp, ViewStyle} from 'react-native'
import colors from 'theme/colors'
import {useTheme} from 'styled-components'

interface PaginationProps {
  activeIndex: number
  length: number
  dotStyle?: StyleProp<ViewStyle>
  containerStyle?: StyleProp<ViewStyle>
  inactiveDotStyle?: StyleProp<ViewStyle>
  inactiveDotScale?: number
  inactiveDotOpacity?: number
}

const Pagination = ({length, activeIndex}: PaginationProps) => {
  const [indexAnimation] = useState(new Animated.Value(0))
  const items = Array.from(Array(length).keys())
  const {borderColor, headings} = useTheme()

  useEffect(() => {
    Animated.timing(indexAnimation, {
      toValue: activeIndex,
      duration: 250,
      useNativeDriver: false,
    }).start()
  }, [activeIndex])

  return (
    <View style={styles.container}>
      {items.map((item, i) => {
        const backgroundColor = indexAnimation.interpolate({
          inputRange: [i - 1, i, i + 1],
          outputRange: [borderColor, headings, borderColor],
          extrapolate: 'clamp',
        })
        return (
          <Animated.View
            key={item}
            style={[
              styles.dot,
              {backgroundColor},
              i === 0 ? styles.firstDot : {},
              i === items.length - 1 ? styles.lastDot : {},
            ]}
          />
        )
      })}
    </View>
  )
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
  },
  dot: {
    marginLeft: 4,
    marginRight: 4,
    borderRadius: 4,
    height: 8,
    width: 8,
    backgroundColor: colors.dirtysnow,
  },
  firstDot: {
    marginLeft: 0,
  },
  lastDot: {
    marginRight: 0,
  },
})

export {Pagination}
