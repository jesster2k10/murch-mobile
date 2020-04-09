import React, {Component} from 'react'
import {Animated} from 'react-native'

interface KenBurnsProps {
  children: React.ReactNode
  zoomScale?: number
  shrinkScale?: number
  duration?: number
  style?: any
  animate?: boolean
}

class KenBurns extends Component<KenBurnsProps> {
  state = {
    scale: new Animated.Value(1),
  }

  private runs = 0
  private loopAnimation: Animated.CompositeAnimation

  componentDidMount() {
    this.loop()
  }

  componentDidUpdate({animate: wasAnimate}: KenBurnsProps) {
    const {animate} = this.props
    if (wasAnimate !== animate) {
      if (animate) {
        this.loopAnimation.start()
      } else {
        this.loopAnimation.stop()
      }
    }
  }

  componentWillUnmount() {
    this.loopAnimation.stop()
  }

  private loop = () => {
    const {scale} = this.state
    const {zoomScale = 1.15, shrinkScale = 1, duration = 10000} = this.props
    this.runs += 1
    this.loopAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(scale, {
          toValue: zoomScale,
          duration,
          useNativeDriver: true,
        }),
        Animated.timing(scale, {
          toValue: shrinkScale,
          duration,
          useNativeDriver: true,
        }),
      ]),
    )
    this.loopAnimation.start()
  }

  render() {
    const {children, style} = this.props
    const {scale} = this.state
    return (
      <Animated.View style={[style, {transform: [{scale}]}]}>
        {children}
      </Animated.View>
    )
  }
}

export default KenBurns
