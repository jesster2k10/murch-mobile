import React from 'react'
import IO from 'react-native-vector-icons/Ionicons'
import FA from 'react-native-vector-icons/FontAwesome'
import FA5 from 'react-native-vector-icons/FontAwesome5'
import Evil from 'react-native-vector-icons/EvilIcons'
import MD from 'react-native-vector-icons/MaterialIcons'
import MDCommunity from 'react-native-vector-icons/MaterialCommunityIcons'
import SimpleLineIcons from 'react-native-vector-icons/SimpleLineIcons'
import Feather from 'react-native-vector-icons/Feather'
import Antd from 'react-native-vector-icons/AntDesign'
import Entypo from 'react-native-vector-icons/Entypo'
import Foundation from 'react-native-vector-icons/Foundation'
import {StyleProp, ViewStyle, View, TouchableOpacity} from 'react-native'
import {useTheme} from 'styled-components'

export interface IconButtonProps {
  icon: string
  size?: 'small' | 'large' | number
  color?: string | null
  style?: StyleProp<ViewStyle>
  containerStyle?: StyleProp<ViewStyle>
  type?:
    | 'fa'
    | 'ion-icons'
    | 'evil-icons'
    | 'simple-line-icons'
    | 'md'
    | 'md-community'
    | 'antd'
    | 'feather'
    | 'entypo'
    | 'fa5'
    | 'foundation'
  onPress?: () => void
}

export const IconButton: React.FunctionComponent<IconButtonProps> = ({
  icon,
  size = 'small',
  color = undefined,
  style,
  containerStyle,
  type,
  onPress,
}: IconButtonProps): JSX.Element => {
  const {headings: defaultColor} = useTheme()
  const iconSize = (() => {
    switch (size) {
      case 'small':
        return 25
      case 'large':
        return 30
      default:
        return size
    }
  })()
  const Icon = (() => {
    switch (type) {
      case 'evil-icons':
        return Evil
      case 'fa':
        return FA
      case 'simple-line-icons':
        return SimpleLineIcons
      case 'md':
        return MD
      case 'antd':
        return Antd
      case 'feather':
        return Feather
      case 'entypo':
        return Entypo
      case 'fa5':
        return FA5
      case 'md-community':
        return MDCommunity
      case 'foundation':
        return Foundation
      default:
        return IO
    }
  })()
  const Container: any = onPress ? TouchableOpacity : View
  return (
    <Container
      style={containerStyle}
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}>
      <Icon
        name={icon}
        size={iconSize}
        color={color || defaultColor}
        style={style}
      />
    </Container>
  )
}
