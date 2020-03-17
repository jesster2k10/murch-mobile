/* eslint-disable react/no-unused-state */
import React, {Component} from 'react'
import {StyleSheet, Animated} from 'react-native'
import {fonts} from 'theme'

export interface CursorProps {
  blink?: boolean
  show?: boolean
  hideWhenDone?: boolean
  hideWhenDoneDelay?: number
  isDone?: boolean
}

export default class Cursor extends Component<CursorProps, any> {
  private _isReRenderingCursor = false

  private blinkAnimationLoop: Animated.CompositeAnimation

  constructor(props: CursorProps) {
    super(props)
    const blinkAnimation = new Animated.Value(0)

    this.blinkAnimationLoop = Animated.loop(
      Animated.sequence([
        Animated.timing(blinkAnimation, {
          toValue: 1,
          duration: 500,
        }),
        Animated.timing(blinkAnimation, {
          toValue: 0,
          duration: 500,
        }),
      ]),
    )

    this.state = {
      shouldRender: props.show,
      blinkAnimation,
    }
  }

  componentDidMount() {
    const {blink} = this.props
    if (blink) {
      this.blinkAnimationLoop.start()
    }
  }

  UNSAFE_componentWillReceiveProps(nextProps: CursorProps) {
    const {isDone, hideWhenDone, hideWhenDoneDelay} = this.props
    const shouldHide = !isDone && nextProps.isDone && hideWhenDone
    if (shouldHide) {
      setTimeout(() => this.setState({shouldRender: false}), hideWhenDoneDelay)
    }
  }

  componentDidUpdate() {}

  private get cursorStyle() {
    const {blinkAnimation} = this.state
    // @ts-ignore
    const opacity = blinkAnimation.interpolate({
      inputRange: [0, 1],
      outputRange: [1, 0],
    })
    return {
      opacity,
      ...styles.cursor,
    }
  }

  _reRenderCursor() {
    this._isReRenderingCursor = true
    this.setState({shouldRender: false}, () => {
      this.setState({shouldRender: true}, () => {
        this._isReRenderingCursor = false
      })
    })
  }

  render() {
    return <Animated.Text style={this.cursorStyle}>|</Animated.Text>
  }
}

// @ts-ignore
Cursor.defaultProps = {
  blink: true,
  show: true,
  element: '|',
  hideWhenDone: false,
  hideWhenDoneDelay: 1000,
  isDone: false,
}

const styles = StyleSheet.create({
  cursor: {
    ...fonts.body,
    fontWeight: '100',
    transform: [{scaleY: 2}],
  },
})
