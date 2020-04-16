import React, {Children, PureComponent} from 'react'
import {View} from 'react-native'
import Whisper, {WhisperConfig} from './Whisper'

interface WhisperProviderProps {
  children: React.ReactNode
}

export type WhisperFunction = (config: WhisperConfig) => void

export interface WhisperChildProp {
  whisper: WhisperFunction
}

export type WhisperComponent<T> = T & WhisperChildProp

class WhisperProvider extends PureComponent<WhisperProviderProps> {
  public render(): JSX.Element {
    const {children, ...props} = this.props
    const rootStyle = {
      flex: 1,
    }
    return (
      <View style={rootStyle}>
        {Children.only(children)}
        <Whisper
          ref={(c) => {
            Whisper.whisperInstance = c
          }}
          {...props}
        />
      </View>
    )
  }
}

export default WhisperProvider
