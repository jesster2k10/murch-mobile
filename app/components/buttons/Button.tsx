import React from 'react'
import {
  TouchableOpacity,
  GestureResponderEvent,
  StyleProp,
  ViewStyle,
  TextStyle,
  Text,
  ActivityIndicator,
  StyleSheet,
  View,
} from 'react-native'
import {fonts} from 'theme/fonts'
import {rfs} from 'utils/rfs'
import {colors} from 'theme/colors'
import {buttonThemes, ButtonTheme} from 'theme'

type ButtonSize = 'small' | 'default'

export interface ButtonProps {
  theme?: ButtonTheme
  disabled?: boolean
  onPress?: (event: GestureResponderEvent) => void
  style?: StyleProp<ViewStyle>
  touchableStyle?: StyleProp<ViewStyle>
  titleStyle?: StyleProp<TextStyle>
  children?: React.ReactNode
  size?: ButtonSize
  loading?: boolean
  block?: boolean
}

const Button: React.FC<ButtonProps> = ({
  disabled = false,
  onPress,
  style,
  touchableStyle,
  theme = 'light',
  children,
  loading = false,
  block = false,
  size = 'default',
  titleStyle,
}: ButtonProps) => {
  const {background, color, style: extraStyles = {}} =
    buttonThemes[disabled ? 'disabled' : theme] || (buttonThemes as any)[0]
  return (
    <TouchableOpacity
      activeOpacity={disabled ? 1 : 0.8}
      onPress={onPress}
      style={[touchableStyle, block ? {flex: 1} : {}]}>
      <View
        style={[
          {backgroundColor: background, padding: size === 'small' ? 8 : 15},
          styles.container,
          extraStyles,
          style,
        ]}>
        {loading ? (
          <ActivityIndicator color={color} />
        ) : (
          <Text
            style={[
              fonts.medium,
              {color},
              size === 'small' ? {fontSize: rfs(10)} : {fontSize: rfs(12)},
              titleStyle,
            ]}>
            {children}
          </Text>
        )}
      </View>
    </TouchableOpacity>
  )
}

const styles = StyleSheet.create({
  container: {
    borderRadius: 4,
    justifyContent: 'center',
    alignItems: 'center',
    flexDirection: 'column',
  },
})

export {Button}
