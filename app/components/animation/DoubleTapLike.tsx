import React from 'react'
import {
  View,
  Animated,
  StyleSheet,
  Easing,
  TouchableWithoutFeedback,
  StyleProp,
  ViewStyle,
} from 'react-native'
import Icon from 'react-native-vector-icons/Ionicons'

interface DoubleTapLikeProps {
  children: React.ReactNode
  onLike?: (liked: boolean) => void
  liked: boolean
  containerStyle?: StyleProp<ViewStyle>
}

const DOUBLE_PRESS_DELAY = 300

export class DoubleTapLike extends React.PureComponent<DoubleTapLikeProps> {
  public state = {
    animation: new Animated.Value(0),
    lastPress: 0,
  }

  animate = () => {
    const {animation} = this.state
    const {onLike} = this.props
    if (onLike) {
      onLike(true)
    }

    Animated.sequence([
      Animated.timing(animation, {
        toValue: 1,
        duration: 350,
        easing: Easing.bounce,
      }),
      Animated.timing(animation, {
        toValue: 0,
        delay: 250,
        duration: 150,
      }),
    ]).start()
  }

  handleImagePress = () => {
    const {lastPress} = this.state
    const now = new Date().getTime()
    const delta = now - lastPress

    if (delta < DOUBLE_PRESS_DELAY) {
      this.animate()
    } else {
      this.setState({
        lastPress: now,
      })
    }
  }

  render() {
    const {children, containerStyle} = this.props
    const {animation} = this.state
    const scale = animation.interpolate({
      inputRange: [0, 1],
      outputRange: [0, 1],
      extrapolate: 'clamp',
    })
    return (
      <TouchableWithoutFeedback
        onPress={this.handleImagePress}
        style={[styles.container, containerStyle]}>
        <View style={styles.content}>
          <View pointerEvents="none" style={styles.doubleTapContainer}>
            <Animated.View
              style={[styles.doubleTapContainer, {transform: [{scale}]}]}>
              <Icon name="md-heart" style={styles.likeIcon} />
            </Animated.View>
          </View>
          {children}
        </View>
      </TouchableWithoutFeedback>
    )
  }
}

const styles = StyleSheet.create({
  container: {},
  content: {
    flex: 1,
    position: 'relative',
  },
  doubleTapContainer: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 100,
  },
  likeIcon: {
    color: 'white',
    fontSize: 110,
  },
})
