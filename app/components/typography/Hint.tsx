import React from 'react'
import {TextProps} from 'react-native'
import Caption from './Caption'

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
  <Caption {...props} style={style}>
    {`${getEmoji(emoji)} `}
    {children}
  </Caption>
)
