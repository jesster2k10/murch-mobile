import React, {PureComponent} from 'react'
import {
  PanResponder,
  PanResponderInstance,
  StyleProp,
  ViewStyle,
  StyleSheet,
  Animated,
  Easing,
  NativeTouchEvent,
  StatusBar,
} from 'react-native'
import FastImage from 'react-native-fast-image'
import {Dimensions, getDistance, getScale} from 'utils/zoom'

interface ZoomDraggableImageProps {
  style?: StyleProp<ViewStyle>
  dimensions: Dimensions
  initialY: number
  onRelease?: () => void
  onDraggingStart?: () => void
  imageURI?: string
}

export class ZoomDraggableImage extends PureComponent<ZoomDraggableImageProps> {
  private panResponder: PanResponderInstance

  public state = {
    gesturePosition: new Animated.ValueXY({
      x: 0,
      y: 0,
    }),
    scale: new Animated.Value(1),
    isDragging: false,
  }

  private initialTouches: NativeTouchEvent[] = []

  private gestureInProgress?: string

  public constructor(props: ZoomDraggableImageProps) {
    super(props)
    this.panResponder = this.createPanResponder()
  }

  public componentDidUpdate = (
    _: ZoomDraggableImageProps,
    {isDragging: wasDragging}: any,
  ) => {
    const {isDragging} = this.state
    if (wasDragging !== isDragging) {
      if (isDragging) {
        StatusBar.setBarStyle('light-content')
      } else {
        StatusBar.setBarStyle('dark-content')
      }
    }
  }

  private get animatedStyle() {
    const {gesturePosition, scale} = this.state
    return {
      transform: [...gesturePosition.getTranslateTransform(), {scale}],
    }
  }

  private createPanResponder = () =>
    PanResponder.create({
      onStartShouldSetPanResponder: (event) => {
        return event.nativeEvent.touches.length === 2
      },
      onMoveShouldSetPanResponder: (event) => {
        const {isDragging} = this.state
        return isDragging ? true : event.nativeEvent.touches.length === 2
      },
      onPanResponderGrant: ({nativeEvent: {touches}}) => {
        const {gesturePosition} = this.state
        const {initialY} = this.props

        this.initialTouches = touches

        gesturePosition.setOffset({
          x: 0,
          y: initialY,
        })

        gesturePosition.setValue({
          x: 0,
          y: 0,
        })

        if (touches.length === 2) {
          this.setState({isDragging: true}, () => {
            const {onDraggingStart} = this.props
            if (onDraggingStart) onDraggingStart()
          })
        }
      },
      onPanResponderMove: ({nativeEvent}, {dx, dy}) => {
        const {touches} = nativeEvent
        const {gesturePosition, scale} = this.state
        // if (touches.length < 2) {
        //   this.release()
        //   return
        // }
        gesturePosition.setValue({
          x: dx,
          y: dy,
        })

        const currentDistance = getDistance(touches)
        const initialDistance = getDistance(this.initialTouches)

        const newScale = getScale(currentDistance, initialDistance)
        if (newScale > 1) {
          scale.setValue(newScale)
        }
      },
      onPanResponderRelease: this.release,
      onPanResponderTerminationRequest: () => {
        return this.gestureInProgress === undefined
      },
      onPanResponderTerminate: this.release,
    })

  private release = () => {
    const {gesturePosition, scale} = this.state
    const {initialY} = this.props
    Animated.parallel([
      Animated.timing(gesturePosition, {
        toValue: {
          x: 0,
          y: 0,
        },
        duration: 200,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
      Animated.timing(scale, {
        toValue: 1,
        duration: 200,
        easing: Easing.out(Easing.ease),
        useNativeDriver: true,
      }),
    ]).start(() => {
      gesturePosition.setOffset({
        x: 0,
        y: initialY,
      })
      this.initialTouches = []
      this.setState(
        {
          isDragging: false,
        },
        () => {
          const {onRelease} = this.props
          if (onRelease) onRelease()
        },
      )
    })
  }

  render() {
    const {style, dimensions, imageURI} = this.props
    const {isDragging, scale} = this.state
    const backgroundOpacityValue = scale.interpolate({
      inputRange: [1, 1.2, 3],
      outputRange: [0, 0.3, 0.8],
    })

    return (
      <>
        <Animated.View
          style={[styles.overlay, {opacity: backgroundOpacityValue}]}
        />
        <Animated.View
          {...this.panResponder.panHandlers}
          style={[styles.image, style, isDragging ? this.animatedStyle : {}]}>
          <FastImage
            source={{
              uri: imageURI,
            }}
            style={{
              width: dimensions.w,
              height: dimensions.h,
            }}
          />
        </Animated.View>
      </>
    )
  }
}

const styles = StyleSheet.create({
  image: {
    height: 300,
  },
  overlay: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'black',
  },
})
