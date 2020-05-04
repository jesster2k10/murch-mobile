import React, {Component} from 'react'
import styled from 'styled-components/native'
import {Small, Bold} from 'components/typography'
import {getHeaderHeight} from 'utils/header'
import {Animated, Easing} from 'react-native'
import {ButtonTheme, buttonThemes} from 'theme'
import {getStatusBarHeight} from 'react-native-iphone-x-helper'
import {Avatar} from 'components/media'

export type WhisperType = 'whisper' | 'shout' | 'whistle'
export type WhisperDuration = 'short' | 'medium' | 'long'
export type WhisperTheme = ButtonTheme

const WHISPER_HEIGHT = 28
const SHOUT_HEIGHT = 65 + getStatusBarHeight(true)

export interface WhisperConfig {
  type?: WhisperType
  message: string
  title?: string
  actor?: any
  backgroundColor?: string
  duration?: WhisperDuration
  tintColor?: string
  theme?: WhisperTheme
}

class Whisper extends Component {
  static whisper(
    message: string,
    config: Omit<WhisperConfig, 'actor' | 'title'>,
  ) {
    this.whisperInstance?.show({
      ...config,
      type: 'whisper',
      message,
    })
  }

  static whistle(
    message: string,
    config?: Omit<WhisperConfig, 'actor' | 'title' | 'message'>,
  ) {
    this.whisperInstance?.show({
      ...config,
      type: 'whistle',
      message,
    })
  }

  static shout(config: Omit<WhisperConfig, 'actor' | 'title'>) {
    this.whisperInstance?.show({
      ...config,
      type: 'shout',
    })
  }

  state = {
    animation: new Animated.Value(0),
    config: Whisper.defaultConfig,
    isOpen: false,
  }

  private currentTimeInterval?: any

  public componentWillUnmount = () => {
    if (this.currentTimeInterval) {
      clearTimeout(this.currentTimeInterval)
    }
  }

  public show = (config: WhisperConfig = Whisper.defaultConfig) => {
    const {isOpen} = this.state
    if (this.currentTimeInterval) {
      clearTimeout(this.currentTimeInterval)
    }

    const showNotification = () => {
      this.setState(
        {
          isOpen: true,
          config,
        },
        this.animateIn,
      )
    }

    if (isOpen) {
      this.setState({isOpen: false}, () => {
        this.animateOut(showNotification)
      })
    } else {
      showNotification()
    }
  }

  private animateIn = () => {
    const {animation} = this.state
    Animated.timing(animation, {
      toValue: 1,
      duration: 200,
      easing: Easing.out(Easing.ease),
    }).start(this.startTimer)
  }

  private startTimer = () => {
    const {config} = this.state
    this.currentTimeInterval = setTimeout(() => {
      this.setState(
        {
          isOpen: false,
          config: Whisper.defaultConfig,
        },
        this.animateOut,
      )
    }, this.interval)
  }

  private animateOut = (done?: () => void) => {
    const {animation} = this.state
    Animated.timing(animation, {
      toValue: 0,
      duration: 200,
    }).start(done)
  }

  private get interval() {
    const {
      config: {duration},
    } = this.state
    switch (duration) {
      case 'medium':
        return 3000
      case 'long':
        return 12500
      default:
        return 3000
    }
  }

  private get animatedBannerStyle() {
    const {
      animation,
      config: {type},
    } = this.state

    switch (type) {
      case 'whisper':
        return {
          marginTop: getHeaderHeight(),
          height: animation.interpolate({
            inputRange: [0, 1],
            outputRange: [0, WHISPER_HEIGHT],
          }),
        }
      case 'whistle':
        return {
          paddingTop: getStatusBarHeight(true),
          paddingBottom: 10,
          transform: [
            {
              translateY: animation.interpolate({
                inputRange: [0, 1],
                outputRange: [-150, 0],
              }),
            },
          ],
        }
      case 'shout':
        return {
          height: SHOUT_HEIGHT,
          transform: [
            {
              translateY: animation.interpolate({
                inputRange: [0, 1],
                outputRange: [-SHOUT_HEIGHT, 0],
              }),
            },
          ],
        }
      default:
        return {}
    }
  }

  private get backgroundColor() {
    const {
      config: {theme = 'primary-contrast', type},
    } = this.state
    if (type === 'shout') {
      return 'rgb(249, 249, 249)'
    }

    return buttonThemes[theme].background
  }

  private get tintColor() {
    const {
      config: {theme = 'primary-contrast'},
    } = this.state
    return buttonThemes[theme].color
  }

  static defaultConfig: WhisperConfig = {
    type: 'shout',
    message: '',
    duration: 'short',
    theme: 'primary-contrast',
  }

  static whisperInstance: Whisper | null

  render() {
    const {
      config: {message, type, title, actor},
    } = this.state
    return (
      <Container pointerEvents="none">
        <Banner
          backgroundColor={this.backgroundColor}
          style={[this.animatedBannerStyle]}>
          {type === 'shout' ? (
            <SafeArea>
              <Shout>
                <Avatar user={actor} />
                <TitleContainer>
                  <Title>{title}</Title>
                  <Message>{message}</Message>
                </TitleContainer>
              </Shout>
            </SafeArea>
          ) : (
            <BannerText color={this.tintColor}>{message}</BannerText>
          )}
        </Banner>
      </Container>
    )
  }
}

const Container = styled.View`
  position: absolute;
  z-index: 0;
  left: 0;
  right: 0;
  top: 0;
`

const Banner = styled(Animated.View)`
  background-color: ${({backgroundColor}) => backgroundColor};
  align-items: center;
  justify-content: center;
`

const BannerText = styled<any>(Small)`
  color: ${({color}) => color};
`

const SafeArea = styled.SafeAreaView`
  flex: 1;
  width: 100%;
  ${({theme}) => theme.borderBottom}
`

const Shout = styled.View`
  flex-direction: row;
  align-items: flex-start;
  align-items: center;
  padding-left: ${({theme}) => theme.containerPadding};
`

const TitleContainer = styled.View``
const Title = styled(Bold)``
const Message = styled(Small)``

export default Whisper
