import React from 'react'
import styled from 'styled-components/native'
import {
  NavigationButton,
  Avatar,
  Bold,
  Caption,
  IconButton,
  ListingRow,
} from 'components'
import {rfs} from 'utils/rfs'
import {UserActions} from 'navigation/actions'
import moment from 'moment'
import {graphql, createFragmentContainer} from 'react-relay'
import {ChatHeader_chat} from 'generated/ChatHeader_chat.graphql'

interface ChatHeaderProps {
  chat?: ChatHeader_chat
}

const ChatHeader = ({chat}: ChatHeaderProps) => {
  const onPress = () => {
    if (!chat || !chat.receiver) return
    UserActions.goToUser(chat.receiver)
  }
  const lastActiveString: string = chat?.receiver.lastActive as any
  const lastActive = moment(lastActiveString).fromNow()
  return (
    <SafeArea>
      <Container>
        <NavigationButton type="back" />
        <AvatarContainer onPress={onPress}>
          <Avatar size="small" user={chat?.receiver} />
          <TitleContainer>
            <Username>
              {chat?.receiver.name || chat?.receiver.username}
            </Username>
            <LastActive>{`Active ${lastActive}`}</LastActive>
          </TitleContainer>
        </AvatarContainer>
        <Actions>
          <IconButton type="feather" icon="alert-triangle" />
        </Actions>
      </Container>
      {chat?.listing ? (
        <ListingRow
          listing={chat?.listing}
          variant={null}
          lineItem={null}
          display="small"
        />
      ) : null}
    </SafeArea>
  )
}

const SafeArea = styled.SafeAreaView`
  background-color: ${({theme}) => theme.background};
`

const Container = styled.View`
  padding-top: 10px;
  padding-bottom: 10px;
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
  flex-direction: row;
  align-items: center;
  ${({theme}) => theme.borderBottom};
  background-color: ${({theme}) => theme.background};
`

const AvatarContainer = styled.TouchableOpacity`
  flex: 1;
  flex-direction: row;
  margin-left: 10px;
`

const TitleContainer = styled.View`
  margin-left: 10px;
  margin-top: -5px;
`

const Username = styled(Bold)`
  font-size: ${rfs(11)}px;
  margin-bottom: 3px;
  font-family: ${({theme}) => theme.fonts.medium};
`

const LastActive = styled(Caption)`
  font-size: ${rfs(10)}px;
`
const Actions = styled.View``

export default createFragmentContainer(ChatHeader, {
  chat: graphql`
    fragment ChatHeader_chat on Chat {
      id
      receiver {
        id
        username
        name
        lastActive
        ...Avatar_user
      }
      listing {
        ...ListingRow_listing
      }
    }
  `,
})
