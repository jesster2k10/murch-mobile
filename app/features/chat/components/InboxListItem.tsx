import React from 'react'
import {TouchableOpacity} from 'react-native'
import {createFragmentContainer, graphql} from 'react-relay'
import {InboxListItem_chat} from 'generated/InboxListItem_chat.graphql'
import {
  Bold,
  Small,
  Caption,
  Avatar,
  AutoUpdatingDate,
  HStack,
} from 'components'
import styled, {css} from 'styled-components/native'
import FastImage from 'react-native-fast-image'
import {rfs} from 'utils/rfs'
import {ChatActions} from 'navigation/actions'
import {truncate} from 'utils/strings'

interface InboxListItemProps {
  chat: InboxListItem_chat
}

const InboxListItem = ({chat}: InboxListItemProps) => {
  const {
    listing: {thumbnails = []},
  } = chat
  const [featuredThumbnail] = thumbnails

  return (
    <TouchableOpacity onPress={() => ChatActions.goToChat(chat)}>
      <Chat>
        <Avatar size={35} user={chat.receiver} />
        <TitleContainer>
          <Title>{chat.receiver.name || chat.receiver.username}</Title>
          <HStack align="center">
            {chat.lastMessage && chat.lastMessage.content ? (
              <Preview unread={!chat.lastMessage.read}>
                {truncate(chat.lastMessage.content, 550)}
              </Preview>
            ) : null}
          </HStack>
          <AutoUpdatingDate date={chat.lastActive}>
            {date => <LastActive>{date.fromNow()}</LastActive>}
          </AutoUpdatingDate>
        </TitleContainer>
        {featuredThumbnail ? (
          <Thumbnail source={{uri: featuredThumbnail.url}} />
        ) : null}
      </Chat>
    </TouchableOpacity>
  )
}

const Chat = styled.View`
  padding: ${({theme}) => theme.containerPadding}px;
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
  ${({theme}) => theme.borderBottom}
`

const TitleContainer = styled.View`
  flex: 1;
  margin-left: 10px;
`

const Title = styled(Bold)`
  color: ${({theme}) => theme.paragraphs};
  font-family: ${({theme}) => theme.fonts.medium};
  font-size: ${rfs(11)};
  margin-bottom: 5px;
`

const Preview = styled(Small)<{unread?: boolean}>`
  font-size: ${rfs(11)};
  color: ${({theme, unread}) => (unread ? theme.headings : theme.carbon)};
  ${({unread, theme}) =>
    unread &&
    css`
      font-family: ${theme.fonts.regular};
    `}
  max-width: 90%;
`

const LastActive = styled(Caption)`
  font-size: ${rfs(9)};
  margin-top: 10px;
`

const Thumbnail = styled(FastImage)`
  width: 40px;
  height: 40px;
  border-radius: 5px;
`

const UnreadDot = styled.View`
  width: 6px;
  height: 6px;
  border-radius: 3px;
  align-self: flex-end;
  background-color: ${({theme}) => theme.headings};
  margin-left: 5px;
  margin-bottom: 5px;
`

export default createFragmentContainer(InboxListItem, {
  chat: graphql`
    fragment InboxListItem_chat on Chat {
      id
      typing
      listing {
        title
        thumbnails: media(variant: thumb) {
          url
        }
      }
      receiver {
        id
        name
        username
        ...Avatar_user
      }
      lastMessage {
        content
        read
      }
      lastActive: updatedAt
    }
  `,
})
