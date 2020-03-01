import React from 'react'
import {MessageText, MessageTextProps, IMessage} from 'react-native-gifted-chat'
import {rfs} from 'utils/rfs'
import {fonts} from 'theme'

const MessageTextComponent = (props: MessageTextProps<IMessage>) => {
  const leftStyle = {
    ...fonts.small,
    fontSize: rfs(12),
  }
  const rightStyle = {
    ...fonts.small,
    fontSize: rfs(12),
    color: 'white',
  }
  return (
    <MessageText
      {...props}
      textStyle={{
        left: leftStyle,
        right: rightStyle,
      }}
    />
  )
}

export const renderMessageText = (props: MessageTextProps<any>) => (
  <MessageTextComponent {...props} />
)
