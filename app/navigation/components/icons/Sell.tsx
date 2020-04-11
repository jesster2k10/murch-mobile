import * as React from 'react'
import Animated from 'react-native-reanimated'
import Icon from 'react-native-vector-icons/Feather'

const AnimatedIcon = Animated.createAnimatedComponent(Icon)
Animated.addWhitelistedNativeProps({
  stroke: true,
})

interface IconProps {
  color: Animated.Node<string>
}

const SellIcon = ({color}: IconProps) => {
  return <AnimatedIcon name="dollar-sign" size={25} color={color} />
}

export default SellIcon
