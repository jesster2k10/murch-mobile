import React, {useState, useEffect} from 'react'
import {Animated} from 'react-native'
import {Bubble, BubbleProps, IMessage} from 'react-native-gifted-chat'
// @ts-ignore
import {useTheme} from 'styled-components'
import {useColorScheme} from 'react-native-appearance'

type ChatBubbleProps = BubbleProps<IMessage>

const ChatBubble = (props: ChatBubbleProps) => {
  const [animation] = useState(new Animated.Value(1))
  const {headings} = useTheme()
  const scheme = useColorScheme()
  const rightBubbleBackgroundColor =
    scheme === 'light' ? headings : 'rgb(28, 28, 28)'

  useEffect(() => {
    Animated.timing(animation, {
      toValue: 2,
      duration: 250,
      useNativeDriver: true,
    }).start()

    return function () {
      Animated.timing(animation, {
        toValue: 0,
        duration: 1,
        useNativeDriver: true,
      }).start()
    }
  }, [animation])

  const animatedTranslateY = animation.interpolate({
    inputRange: [0, 1, 2],
    outputRange: [-100, 10, 0],
    extrapolate: 'clamp',
  })

  const animatedOpacity = animation.interpolate({
    inputRange: [0, 1, 2],
    outputRange: [0, 0, 1],
    extrapolate: 'clamp',
  })

  const animationStyle = {
    transform: [{translateY: animatedTranslateY}],
    opacity: animatedOpacity,
  }
  const wrapperStyle = {
    left: {
      backgroundColor: 'rgba(0, 0, 0, 0.07)',
      borderRadius: 5,
    },
    right: {
      backgroundColor: rightBubbleBackgroundColor,
      borderRadius: 5,
    },
  }

  return (
    <Animated.View style={animationStyle}>
      <Bubble {...props} wrapperStyle={wrapperStyle} />
    </Animated.View>
  )
}

export const renderChatBubble = (props: BubbleProps<any>) => (
  <ChatBubble {...props} />
)

export default ChatBubble
