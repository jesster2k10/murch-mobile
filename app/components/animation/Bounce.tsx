import React, {PureComponent} from 'react'
import {Animated, TouchableOpacity, Easing} from 'react-native'

interface BounceProps {
  onPress?: () => void
  shrinkScale?: number
  expandScale?: number
  animationDuration?: number
}

export class Bounce extends PureComponent<BounceProps> {
  private animatedScale: Animated.Value = new Animated.Value(1)

  public bounce = () => {
    this.onPressIn(this.onPressOut)
  }

  private onPressIn = (callback?: () => void) => {
    const {shrinkScale = 0.7, animationDuration} = this.props
    Animated.timing(this.animatedScale, {
      toValue: shrinkScale,
      duration: animationDuration,
      easing: Easing.elastic(1),
      useNativeDriver: true,
    }).start(callback)
  }

  private onPressOut = () => {
    const {animationDuration} = this.props
    Animated.timing(this.animatedScale, {
      toValue: 1,
      duration: animationDuration,
      easing: Easing.elastic(1),
      useNativeDriver: true,
    }).start()
  }

  public render(): JSX.Element {
    const {children, onPress} = this.props
    return (
      <TouchableOpacity onPress={onPress} onPressIn={this.bounce}>
        <Animated.View style={{transform: [{scale: this.animatedScale}]}}>
          {children}
        </Animated.View>
      </TouchableOpacity>
    )
  }
}

// @ts-ignore
Bounce.defaultProps = {
  shrinkScale: 1,
  expandScale: 1,
  animationDuration: 150,
}
