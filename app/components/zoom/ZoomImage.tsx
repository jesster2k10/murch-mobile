import React, {PureComponent} from 'react'
import {StyleSheet, View, SafeAreaView} from 'react-native'
import {Dimensions} from 'utils/zoom'
import {metrics} from 'theme/metrics'
import {getStatusBarHeight} from 'react-native-iphone-x-helper'
import {ZoomDraggableImage} from './ZoomDraggableImage'

export interface ZoomShowConfig {
  dimensions: Dimensions
  image: string
  onShow?: () => void
  onFinish?: () => void
}

interface ZoomImageState {
  dimensions: Dimensions
  image?: string
  onShow?: () => void
  onFinish?: () => void
  visible: boolean
}

export class ZoomImage extends PureComponent {
  public static show(config: ZoomShowConfig) {
    if (this.instance) {
      this.instance.showZoom(config)
    }
  }

  public state: ZoomImageState = {
    dimensions: {
      h: 358.5,
      w: 414,
      x: 0,
      y: 67.5,
    },
    visible: false,
  }

  private topHeight = getStatusBarHeight(true)

  private get imageY() {
    const {
      dimensions: {y},
    } = this.state
    return y - this.topHeight
  }

  private get style() {
    const {
      dimensions: {w = metrics.screenWidth, h},
    } = this.state
    return {
      width: w,
      height: h,
      transform: [
        {
          translateY: this.imageY,
        },
      ],
    }
  }

  private showZoom = ({
    dimensions,
    onShow,
    onFinish,
    image,
  }: ZoomShowConfig) => {
    this.setState({
      dimensions,
      visible: true,
      onShow,
      onFinish,
      image,
    })
  }

  private onFinish = () => {
    const {onFinish} = this.state
    this.setState({
      visible: false,
    })
    if (onFinish) {
      onFinish()
    }
  }

  public static instance: ZoomImage | null

  render() {
    const {visible, dimensions, onShow, image} = this.state

    if (!visible) {
      return null
    }

    return (
      <View style={styles.absolute}>
        <SafeAreaView style={styles.container}>
          <ZoomDraggableImage
            style={this.style}
            dimensions={dimensions}
            initialY={this.imageY}
            onDraggingStart={onShow}
            onRelease={this.onFinish}
            imageURI={image}
          />
        </SafeAreaView>
      </View>
    )
  }
}

const styles = StyleSheet.create({
  absolute: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: 'transparent',
    zIndex: 10000000,
  },
  container: {
    flex: 1,
  },
})
