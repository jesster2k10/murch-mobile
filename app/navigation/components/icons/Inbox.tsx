import * as React from 'react'
import Animated from 'react-native-reanimated'
import Icon from 'react-native-vector-icons/AntDesign'

const AnimatedIcon = Animated.createAnimatedComponent(Icon)
Animated.addWhitelistedNativeProps({
  stroke: true,
})

interface IconProps {
  color: Animated.Node<string>
}

const InboxIcon = ({color}: IconProps) => {
  return <AnimatedIcon name="inbox" size={25} color={color} />
}

export default InboxIcon
