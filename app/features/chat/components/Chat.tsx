import React, {memo, useState} from 'react'
import {
  graphql,
  createPaginationContainer,
  RelayPaginationProp,
} from 'react-relay'
import {GiftedChat} from 'react-native-gifted-chat'
import {UserActions} from 'navigation/actions'
import {Chat_chat} from 'generated/Chat_chat.graphql'
import {Chat_viewer} from 'generated/Chat_viewer.graphql'
import {VideoPlayer} from 'components/media'
import useChat from '../hooks/useChat'
import {renderChatBubble} from './ChatBubble'
import {renderMessageText} from './MessageText'
import {renderDay} from './Day'
import {renderInputToolbar} from './InputToolbar'
import {renderComposer} from './Composer'
import {renderSystemMessage} from './SystemMessage'
import Accessory from './Accessory'
import Send from './Send'
import ChatHeader from './ChatHeader'
import Attachments from './Attachments'
import MessageVideo from './Video'
import {renderMessageImage} from './Image'

interface ChatProps {
  chat: Chat_chat
  viewer: Chat_viewer
  retry?: any
  relay: RelayPaginationProp
}

const Chat = (props: ChatProps) => {
  const {chat, viewer} = props
  const [videoPlayerVisible, setVideoPlayerVisible] = useState(false)
  const [videoSrc, setVideoSrc] = useState('')
  const {
    messages,
    fetchMore,
    fetchMoreLoading,
    onSend,
    uploadAttachment,
    uploadProgress,
    uploadStatus,
    onChangeUri,
    onRemoveAttachment,
    attachmentCount,
    uris,
    uploading,
  } = useChat(props)

  const openVideoPlayer = (source: string) => {
    setVideoSrc(source)
    setVideoPlayerVisible(true)
  }

  const closeVideoPlayer = () => {
    setVideoPlayerVisible(false)
    setVideoSrc('')
  }

  const renderAccessory = () => <Accessory listing={chat?.listing} />
  const renderChatFooter = () => (
    <Attachments
      attachmentCount={attachmentCount}
      onChangeUri={onChangeUri}
      onRemoveAttachment={onRemoveAttachment}
      uploadAttachment={uploadAttachment}
      uploadProgress={uploadProgress}
      uploadStatus={uploadStatus}
      uris={uris}
    />
  )
  const renderMessageVideo = (videoProps: any) => (
    <MessageVideo {...videoProps} openVideoPlayer={openVideoPlayer} />
  )

  const renderSend = (sendProps: any) => (
    <Send {...sendProps} uploading={uploading} />
  )

  return (
    <>
      <VideoPlayer
        visible={videoPlayerVisible}
        onClose={closeVideoPlayer}
        src={videoSrc}
      />
      <ChatHeader chat={chat} />
      <GiftedChat
        user={{
          ...viewer,
          avatar: viewer.avatar?.url ?? undefined,
        }}
        messages={messages}
        renderBubble={renderChatBubble}
        renderMessageText={renderMessageText}
        renderDay={renderDay}
        renderInputToolbar={renderInputToolbar}
        renderSend={renderSend}
        renderComposer={renderComposer}
        renderSystemMessage={renderSystemMessage}
        renderAccessory={renderAccessory}
        minInputToolbarHeight={50}
        onLoadEarlier={fetchMore}
        isLoadingEarlier={fetchMoreLoading}
        onPressAvatar={UserActions.pushToUser}
        renderChatFooter={renderChatFooter}
        renderMessageVideo={renderMessageVideo}
        renderMessageImage={renderMessageImage}
        onSend={onSend}
      />
    </>
  )
}

export default createPaginationContainer(
  memo(Chat),
  {
    chat: graphql`
      fragment Chat_chat on Chat
        @argumentDefinitions(
          count: {type: "Int", defaultValue: 10}
          cursor: {type: "String"}
        ) {
        id
        messages(first: $count, after: $cursor)
          @connection(key: "Chat_messages") {
          edges {
            node {
              _id: uuid
              text: content
              user: sender {
                _id: id
                username
                avatar {
                  url
                }
              }
              system: systemMessage
              media {
                url
                type
              }
              createdAt
            }
          }
        }
        listing {
          ...Accessory_listing
        }
        ...ChatHeader_chat
      }
    `,
    viewer: graphql`
      fragment Chat_viewer on User {
        _id: id
        username
        avatar {
          url
        }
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
