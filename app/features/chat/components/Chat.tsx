import React, {useEffect, useCallback} from 'react'
import {
  graphql,
  createPaginationContainer,
  RelayPaginationProp,
} from 'react-relay'
import {Chat_chat} from 'generated/Chat_chat.graphql'
import {GiftedChat, IMessage} from 'react-native-gifted-chat'
import {useNavigation} from '@react-navigation/native'
import isEmpty from 'lodash/isEmpty'
import {useFetchMore} from 'store/hooks'
import {CreateChatMessage} from 'mutations'
import {renderChatBubble} from './ChatBubble'
import {renderMessageText} from './MessageText'
import {renderDay} from './Day'
import {renderInputToolbar} from './InputToolbar'
import {renderSend} from './Send'
import {renderComposer} from './Composer'
import ChatHeader from './ChatHeader'
import {renderSystemMessage} from './SystemMessage'
import {Chat_viewer} from 'generated/Chat_viewer.graphql'
import {UserActions} from 'navigation/actions'

interface ChatProps {
  chat: Chat_chat
  viewer: Chat_viewer
  loading?: boolean
  error?: any
  retry?: any
  relay: RelayPaginationProp
}

const Chat = ({chat, loading, error, retry, relay, viewer}: ChatProps) => {
  const {setOptions} = useNavigation()
  const messages = chat?.messages?.edges
    ?.map(edge => edge?.node)
    .filter(node => !isEmpty(node)) as IMessage[]

  useEffect(() => {
    setOptions({
      header: () => null,
    })
  }, [])
  const [fetchMore, fetchMoreLoading] = useFetchMore(relay)
  const [commit] = CreateChatMessage.useCommit()
  const onSend = useCallback(
    (messages: IMessage[]) => {
      const message = messages[0]
      commit({
        chatId: chat.id,
        content: message.text,
        uuid: message._id,
      })
    },
    [chat],
  )

  return (
    <>
      <ChatHeader chat={chat} />
      <GiftedChat
        user={viewer as any}
        messages={messages}
        renderBubble={renderChatBubble}
        renderMessageText={renderMessageText}
        renderDay={renderDay}
        renderInputToolbar={renderInputToolbar}
        renderSend={renderSend}
        renderComposer={renderComposer}
        renderSystemMessage={renderSystemMessage}
        minInputToolbarHeight={53}
        onLoadEarlier={fetchMore}
        isLoadingEarlier={fetchMoreLoading}
        onPressAvatar={UserActions.pushToUser}
        onSend={onSend}
      />
    </>
  )
}

export default createPaginationContainer(
  Chat,
  {
    chat: graphql`
      fragment Chat_chat on Chat
        @argumentDefinitions(
          count: {type: "Int", defaultValue: 10}
          cursor: {type: "String"}
        ) {
        id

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

        messages(first: $count, after: $cursor)
          @connection(key: "Chat_messages") {
          edges {
            node {
              _id: uuid
              text: content
              user: sender {
                _id: id
                username
                avatar
              }
              system: systemMessage
              createdAt
            }
          }
        }
      }
    `,
    viewer: graphql`
      fragment Chat_viewer on User {
        _id: id
        username
        avatar
      }
    `,
  },
  {
    getVariables: (_, {count, cursor}) => ({count, cursor}),
    query: graphql`
      query ChatPaginationQuery($count: Int!, $cursor: String, $chatId: ID!) {
        node(id: $chatId) {
          ... on Chat {
            ...Chat_chat @arguments(count: $count, cursor: $cursor)
          }
        }
      }
    `,
  },
)
