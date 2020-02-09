import React from 'react'
import {Text, TextProps} from 'react-native'
import {fonts} from 'theme/fonts'

export type HintEmoji = 'lightbulb' | 'star' | 'rocket' | 'sparkle'

interface Props {
  children: React.ReactNode
  emoji?: HintEmoji | string
}

type HintProps = Props & TextProps

const getEmoji = (emoji: HintEmoji | string): string => {
  switch (emoji) {
    case 'lightbulb':
      return '💡'
    case 'star':
      return '💫'
    case 'sparkle':
      return '✨'
    case 'rocket':
      return '🚀'
    default:
      return emoji
  }
}

export const Hint: React.FC<HintProps> = ({
  style,
  children,
  emoji = 'sparkle',
  ...props
}: HintProps) => (
  <Text {...props} style={[fonts.caption, style]}>
    {`${getEmoji(emoji)} `}
    {children}
  </Text>
)
