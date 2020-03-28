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
import {
  StyleProp,
  ViewStyle,
  View,
  TouchableOpacity,
  Animated,
} from 'react-native'
import colors from 'theme/colors'
import {HStack} from './Stack'
import {Small} from 'components/typography'

export interface IconProps {
  icon: string
  size?: 'small' | 'large' | number
  color?: string
  style?: StyleProp<ViewStyle>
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
    | 'fontawesome'
    | 'material'
    | 'ant'
    | 'simple_line_icons'
  onPress?: () => void
}

export const Icon: React.FunctionComponent<IconProps> = ({
  icon,
  size = 'small',
  color = colors.headings,
  style,
  type,
  onPress,
}: IconProps): JSX.Element => {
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
  const IconComponent = (() => {
    switch (type) {
      case 'evil-icons':
        return Evil
      case 'fa':
      case 'fontawesome':
        return FA
      case 'simple-line-icons':
      case 'simple_line_icons':
        return SimpleLineIcons
      case 'md':
      case 'material':
        return MD
      case 'antd':
      case 'ant':
        return Antd
      case 'feather':
        return Feather
      case 'entypo':
        return Entypo
      case 'fa5':
        return FA5
      case 'md-community':
        return MDCommunity
      default:
        return IO
    }
  })()
  const AnimatedIcon = Animated.createAnimatedComponent(IconComponent)
  const Container = onPress ? TouchableOpacity : View
  return (
    // @ts-ignore
    <Container onPress={onPress} activeOpacity={0.8}>
      <AnimatedIcon name={icon} size={iconSize} color={color} style={style} />
    </Container>
  )
}

export const IconText: React.FC<IconProps & {children: React.ReactNode}> = ({
  children,
  ...props
}: any) => (
  <HStack>
    <Icon {...props} size={13} />
    <Small style={{marginTop: 1, marginLeft: 2.5}}>{children}</Small>
  </HStack>
)
