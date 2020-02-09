import React, {PureComponent} from 'react'
import {
  View,
  Animated,
  Text,
  StyleSheet,
  StyleProp,
  ViewStyle,
} from 'react-native'
import colors from 'theme/colors'

interface PaginationProps {
  activeIndex: number
  length: number
  dotStyle?: StyleProp<ViewStyle>
  containerStyle?: StyleProp<ViewStyle>
  inactiveDotStyle?: StyleProp<ViewStyle>
  inactiveDotScale?: number
  inactiveDotOpacity?: number
}

export class Pagination extends PureComponent<PaginationProps> {
  public state = {
    indexAnimation: new Animated.Value(0),
  }

  public componentDidUpdate = ({
    activeIndex: oldActiveIndex,
  }: PaginationProps) => {
    const {activeIndex} = this.props
    if (activeIndex !== oldActiveIndex) {
      const {indexAnimation} = this.state
      Animated.timing(indexAnimation, {
        toValue: activeIndex,
        duration: 250,
      }).start()
    }
  }

  public render(): JSX.Element {
    const {indexAnimation} = this.state
    const {length} = this.props
    const items = Array.from(Array(length).keys())
    return (
      <View style={styles.container}>
        {items.map((item, i) => {
          const backgroundColor = indexAnimation.interpolate({
            inputRange: [i - 1, i, i + 1],
            outputRange: [colors.dirtysnow, colors.headings, colors.dirtysnow],
            extrapolate: 'clamp',
          })
          return (
            <Animated.View
              key={item}
              style={[
                styles.dot,
                {backgroundColor},
                i === 0 ? {marginLeft: 0} : {},
                i === items.length - 1 ? {marginRight: 0} : {},
              ]}
            />
          )
        })}
      </View>
    )
  }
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
})
