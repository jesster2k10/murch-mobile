import React from 'react'
import {
  TouchableOpacity,
  StyleProp,
  ViewStyle,
  TextStyle,
  Text,
  ActivityIndicator,
  StyleSheet,
  View,
} from 'react-native'
import {fonts} from 'theme/fonts'
import {rfs} from 'theme/rfs'
import {buttonThemes, ButtonTheme, darkButtonThemes} from 'theme'
import {useColorScheme} from 'react-native-appearance'

type ButtonSize = 'small' | 'default'

export interface ButtonProps {
  theme?: ButtonTheme
  buttonTheme?: ButtonTheme
  disabled?: boolean
  onPress?: (event: any) => void
  style?: StyleProp<ViewStyle>
  touchableStyle?: StyleProp<ViewStyle>
  titleStyle?: StyleProp<TextStyle>
  children?: React.ReactNode
  size?: ButtonSize
  loading?: boolean
  block?: boolean
  icon?: any
  iconPosition?: 'right' | 'left'
  iconLayout?: 'block' | 'default'
  width?: number | string
}

const Button: React.FC<ButtonProps> = ({
  disabled = false,
  onPress,
  style,
  touchableStyle,
  theme: _theme = 'monochrome-bordered',
  children,
  loading = false,
  block = false,
  size = 'small',
  titleStyle,
  buttonTheme,
  icon,
  iconPosition = 'left',
  iconLayout = 'block',
  width,
}: ButtonProps) => {
  const scheme = useColorScheme()
  const theme = buttonTheme || _theme
  const themes = scheme === 'dark' ? darkButtonThemes : buttonThemes
  // @ts-ignore
  const {background, color, style: extraStyles = {}} =
    themes[disabled ? 'disabled' : theme] || (themes as any)[0]
  const padding = size === 'small' ? 8 : 15
  const renderIcon = () => {
    return React.cloneElement(icon, {
      size: size === 'small' ? rfs(12) : rfs(14),
      color,
    })
  }
  return (
    <TouchableOpacity
      activeOpacity={disabled ? 1 : 0.8}
      onPress={onPress}
      style={[touchableStyle, block ? styles.block : {}]}>
      <View
        style={[
          {
            backgroundColor: background,
            padding,
            width,
          },
          styles.container,
          extraStyles,
          style,
          icon && styles.containerWithIcon,
        ]}>
        {loading ? (
          <ActivityIndicator color={color} />
        ) : React.isValidElement(children) && typeof children !== 'string' ? (
          children
        ) : (
          <>
            {icon && iconPosition === 'left' ? renderIcon() : null}
            <Text
              style={[
                fonts.medium,
                {color},
                size === 'small' ? {fontSize: rfs(10)} : {fontSize: rfs(12)},
                titleStyle,
                icon && iconPosition === 'left' && styles.titleWithLeftIcon,
                icon && iconPosition === 'right' && styles.titleWithRightIcon,
                icon && iconLayout === 'block' && styles.block,
              ]}>
              {children}
            </Text>
            {icon && iconPosition === 'right' ? renderIcon() : null}
          </>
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
  containerWithIcon: {
    flexDirection: 'row',
  },
  titleWithLeftIcon: {
    marginLeft: 2.5,
    textAlign: 'center',
  },
  titleWithRightIcon: {
    marginRight: 2.5,
  },
  block: {
    flex: 1,
  },
})

export {Button}
