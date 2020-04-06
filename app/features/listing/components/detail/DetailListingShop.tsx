import React from 'react'
import {createFragmentContainer, graphql} from 'react-relay'
import {DetailListingShop_listing} from 'generated/DetailListingShop_listing.graphql'
import {Avatar, Text, Small, Button} from 'components'
import styled from 'styled-components/native'
import {FollowUserMutation, CreateChat as CreateChatMutation} from 'mutations'
import {UserActions} from 'navigation/actions'

interface DetailListingShopProps {
  listing: DetailListingShop_listing
  viewerId?: string
}

const DetailListingShop = ({listing, viewerId}: DetailListingShopProps) => {
  const {user} = listing
  const [followUser] = FollowUserMutation.useCommit()
  const isCurrentUser = user.id === viewerId
  const createChat = CreateChatMutation.useCommit(listing)
  const handleFollow = () =>
    followUser({
      userId: user.id,
      followed: !user.follows,
    })

  return (
    <Section>
      <SectionTitle>Seller</SectionTitle>
      <Container onPress={() => UserActions.goToUser(user)}>
        <Avatar user={user} size={45} />
        <Details>
          <Name>{user.name || user.username}</Name>
          <Count>{user.listingsCount} items for sale</Count>
        </Details>
        {!isCurrentUser ? (
          <Actions>
            <Action
              buttonTheme={!user.follows ? 'dark' : 'monochrome-bordered'}
              onPress={handleFollow}>
              {user.follows ? 'Unfollow' : 'Follow'}
            </Action>
            <Action onPress={createChat}>Message</Action>
          </Actions>
        ) : (
          <Actions>
            <Action onPress={UserActions.pushToEditProfile}>
              Edit Profile
            </Action>
          </Actions>
        )}
      </Container>
    </Section>
  )
}

const Section = styled.View`
  padding-top: ${({theme}) => theme.containerPadding}px;
  margin-top: 20px;
`

const SectionTitle = styled(Text)`
  font-family: ${({theme}) => theme.fonts.medium};
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
  margin-bottom: 15px;
`

const Container = styled.TouchableOpacity`
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
  flex-direction: row;
  align-items: center;
`

const Details = styled.View`
  flex-direction: column;
  margin-left: 15px;
  flex: 1;
`

const Name = styled(Small)`
  font-family: ${({theme}) => theme.fonts.medium};
`

const Count = styled(Small)`
  font-size: ${({theme}) => theme.rfs(10)};
  color: grey;
`

const Actions = styled.View`
  flex-direction: row;
`

const Action = styled(Button)`
  margin-left: 5px;
`

export default createFragmentContainer(DetailListingShop, {
  listing: graphql`
    fragment DetailListingShop_listing on Listing {
      id
      user {
        id
        name
        username
        listingsCount
        follows
        ...Avatar_user
      }
    }
  `,
})
