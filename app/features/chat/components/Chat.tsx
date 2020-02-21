import React, {useEffect} from 'react'
import {View, Text} from 'react-native'
import {createFragmentContainer, graphql} from 'react-relay'
import {Chat_chat} from 'generated/Chat_chat.graphql'
import {GiftedChat, IMessage} from 'react-native-gifted-chat'
import {useNavigation} from '@react-navigation/native'
import isEmpty from 'lodash/isEmpty'
import {renderChatBubble} from './ChatBubble'
import {renderMessageText} from './MessageText'
import {renderDay} from './Day'
import {renderInputToolbar} from './InputToolbar'
import {renderSend} from './Send'
import {renderComposer} from './Composer'
import ChatHeader from './ChatHeader'

interface ChatProps {
  chat: Chat_chat
  loading?: boolean
  error?: any
  retry?: any
}

const Chat = ({chat, loading, error, retry}: ChatProps) => {
  const {setOptions} = useNavigation()
  const messages = chat?.messages?.edges
    ?.map(edge => edge?.node)
    .filter(node => !isEmpty(node)) as IMessage[]

  useEffect(() => {
    setOptions({
      header: () => null,
    })
  }, [])

  return (
    <>
      <ChatHeader chat={chat} />
      <GiftedChat
        messages={messages}
        renderBubble={renderChatBubble}
        renderMessageText={renderMessageText}
        renderDay={renderDay}
        renderInputToolbar={renderInputToolbar}
        renderSend={renderSend}
        renderComposer={renderComposer}
      />
    </>
  )
}

export default createFragmentContainer(Chat, {
  chat: graphql`
    fragment Chat_chat on Chat {
      receiver {
        id
        avatar
        username
        name
        lastActive
      }

      listing {
        ...ListingRow_listing
      }

      messages {
        edges {
          node {
            _id: uuid
            text: content
            user: sender {
              _id: id
              username: name
              avatar
            }
            system: systemMessage
            createdAt
          }
        }
      }
    }
  `,
})
