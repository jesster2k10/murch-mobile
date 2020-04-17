import React from 'react'
import {
  StyleProp,
  ViewStyle,
  StyleSheet,
  Platform,
  View,
  TextStyle,
  ActivityIndicator,
  TouchableOpacity,
} from 'react-native'
import colors from 'theme/colors'
import {Small} from 'components/typography'
import {useNavigation} from '@react-navigation/native'
import {routes} from 'navigation/routes'
import {rfs} from 'utils/rfs'
import {fontFamilies} from 'theme'
import {useTheme} from 'styled-components'
import {IconButton} from './IconButton'

interface Props {
  type?:
    | 'back'
    | 'add'
    | 'close'
    | 'drawer'
    | 'done'
    | 'cart'
    | 'loading'
    | 'next'
  icon?: string
  iconType?: string
  onPress?: () => void
  containerStyle?: StyleProp<ViewStyle>
  style?: StyleProp<TextStyle>
  route?: string
  children?: string
}

type NavigationButtonProps = Props

export const NavigationButton: React.FC<NavigationButtonProps> = ({
  onPress,
  type,
  icon,
  containerStyle,
  style,
  iconType,
  route,
  children,
}: NavigationButtonProps) => {
  const navigation = useNavigation()
  const {paragraphs: tintColor} = useTheme()
  // const cartItems = useSelector(cartItemCountSelector)
  // const [badgeAnimation] = useState(new Animated.Value(0))

  // const showCartBadge = cartItems > 0 && type === 'cart'
  const getIconName = (): string => {
    if (type) {
      switch (type) {
        case 'back':
          return 'chevron-left'
        case 'add':
          return 'plus'
        case 'close':
          return 'x'
        case 'drawer':
          return 'menu'
        case 'done':
          return 'check'
        case 'cart':
          return 'shopping-bag'
        default:
          return ''
      }
    }
    return icon || ''
  }
  const handlePress = () => {
    if (route) {
      return navigation.navigate(route)
    }

    if (onPress) {
      return onPress()
    }

    switch (type) {
      case 'back':
        return navigation.goBack()
      case 'cart':
        return navigation.navigate(routes.main.cart)
      case 'close':
        return navigation.goBack()
      case 'drawer':
        // @ts-ignore
        return navigation.openDrawer()
      case 'done':
        return navigation.goBack()
      default:
        return onPress ? onPress() : null
    }
  }

  // const scale = badgeAnimation.interpolate({
  //   inputRange: [0, 1],
  //   outputRange: [1, 1.1],
  //   extrapolate: 'clamp',
  // })

  // useEffect(() => {
  //   Animated.sequence([
  //     Animated.timing(badgeAnimation, {
  //       toValue: 1,
  //       duration: 100,
  //     }),
  //     Animated.timing(badgeAnimation, {
  //       toValue: 0,
  //       duration: 100,
  //     }),
  //   ]).start()
  // }, [cartItems])
  const renderIcon = () => {
    return children ? (
      <TouchableOpacity onPress={handlePress}>
        <Small style={styles.title}>{children}</Small>
      </TouchableOpacity>
    ) : (
      <IconButton
        icon={getIconName()}
        color={tintColor || colors.headings}
        size={type === 'drawer' ? 23 : 22}
        style={style}
        containerStyle={containerStyle}
        onPress={handlePress}
        type={(iconType as any) || 'feather'}
      />
    )
  }
  return (
    <View>
      {type !== 'loading' ? renderIcon() : <ActivityIndicator />}
      {/* {showCartBadge && (
        <Animated.View style={[styles.badge, {transform: [{scale}]}]}>
          <Small style={styles.badgeText}>
            {cartItems > 9 ? '9+' : cartItems}
          </Small>
        </Animated.View>
      )} */}
    </View>
  )
}

interface NavigationButtonsProps {
  children: React.ReactNode
  position?: 'left' | 'right'
}

export const NavigationButtons: React.FC<NavigationButtonsProps> = ({
  children,
  position = 'right',
}: NavigationButtonsProps) => (
  <View style={[styles[position], styles.container]}>
    {React.Children.map(children, (child: any) => (
      <View style={styles.button}>{child}</View>
    ))}
  </View>
)

const badgeSize = 18

const styles = StyleSheet.create({
  right: {
    ...Platform.select({
      android: {
        marginRight: 4,
      },
      default: {
        marginRight: 3,
      },
    }),
  },
  left: {
    ...Platform.select({
      android: {
        marginLeft: 4,
      },
      default: {
        marginLeft: 5,
      },
    }),
  },
  button: {
    marginHorizontal: 5,
  },
  container: {
    flexDirection: 'row',
    paddingHorizontal: 11,
  },
  badge: {
    backgroundColor: 'red',
    width: badgeSize,
    height: badgeSize,
    borderRadius: badgeSize / 2,
    position: 'absolute',
    right: -8,
    top: -8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {
    color: 'white',
    fontSize: rfs(10),
    fontFamily: fontFamilies.medium,
  },
  title: {
    fontSize: 15,
  },
})
