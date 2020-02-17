import React, {Component} from 'react'
import {Animated, StyleProp, ViewStyle} from 'react-native'

export type FadeDirection = 'up' | 'down' | 'right' | 'cross' | 'left'

interface FadeProps {
  visible?: boolean
  style?: StyleProp<ViewStyle>
  children: React.ReactNode
  direction?: FadeDirection
  duration?: 'short' | 'default'
  useNativeDriver?: boolean
}

interface FadeState {
  visible?: boolean
}

export class Fade extends Component<FadeProps, FadeState> {
  private visibility: Animated.Value = new Animated.Value(
    // eslint-disable-next-line react/destructuring-assignment
    this.props.visible ? 1 : 0,
  )

  public state = {
    // eslint-disable-next-line react/destructuring-assignment
    visible: this.props.visible,
  }

  componentDidUpdate({visible: wasVisible}: FadeProps) {
    const {visible, useNativeDriver = true} = this.props
    if (visible !== wasVisible) {
      Animated.timing(this.visibility, {
        toValue: visible ? 1 : 0,
        duration: this.duration,
        useNativeDriver,
      }).start(() => !visible && this.setState({visible}))

      if (visible) {
        this.setState({visible})
      }
    }
  }

  private get duration() {
    const {duration} = this.props
    switch (duration) {
      case 'short':
        return 100
      default:
        return 200
    }
  }

  render(): JSX.Element {
    // prettier-ignore
    const {
      style,
      children,
      direction = 'down',
      ...rest
    } = this.props
    const {visible} = this.state

    const directions = {
      up: [5, 0],
      down: [-5, 0],
      left: [-5, 0],
      right: [5, 0],
      cross: [0, 0],
    }

    const test = this.visibility.interpolate({
      inputRange: [0, 1],
      outputRange: directions[direction] || [0, 0],
    })

    const containerStyle = {
      opacity: this.visibility.interpolate({
        inputRange: [0, 1],
        outputRange: [0, 1],
      }),
      transform: [
        direction === 'up' || direction === 'down'
          ? {
              translateY: test,
            }
          : {
              translateX: test,
            },
      ],
    }

    const combinedStyle = [containerStyle, style]
    return (
      <Animated.View style={visible ? combinedStyle : containerStyle} {...rest}>
        {visible ? children : null}
      </Animated.View>
    )
  }
}

// @ts-ignore
Fade.defaultProps = {
  direction: 'up',
  visible: true,
  useNativeDriver: true,
}
