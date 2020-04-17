import React from 'react'
import {ListingItemActions_listing} from 'generated/ListingItemActions_listing.graphql'
import styled from 'styled-components/native'
import {IconButton, Button} from 'components/buttons'
import {LikeButton} from 'components/buttons/LikeButton'
import {View} from 'react-native'
import {ListingActions} from 'navigation/actions'
import {CreateChat} from 'mutations'
import {graphql, createFragmentContainer} from 'react-relay'

interface ListingItemActionsProps {
  listing: ListingItemActions_listing
  children: React.ReactNode
  onLike: (liked: boolean) => void
  viewerId?: string
}

const ListingItemActions = ({
  listing,
  children,
  onLike,
  viewerId,
}: ListingItemActionsProps) => {
  const createChat = CreateChat.useCommit(listing)
  const isOwner = viewerId === listing.user.id
  return (
    <View>
      <Actions>
        <Left>
          <LikeButton onLike={onLike} liked={listing.liked} size={26} />
          <Action
            icon="message-circle"
            type="feather"
            size={27}
            onPress={() => ListingActions.goToListingComments(listing)}
          />
          <Action icon="mail" type="feather" size={27} onPress={createChat} />
        </Left>
        <Middle pointerEvents="none">{children}</Middle>
        <Right>
          {isOwner ? (
            <Button theme="monochrome-bordered" size="small">
              Edit Listing
            </Button>
          ) : (
            <Button
              theme={listing.soldOut ? 'disabled' : 'monochrome-bordered'}
              size="small"
              onPress={() => ListingActions.goToPurchase(listing)}>
              {listing.soldOut ? 'Sold Out' : 'Purchase'}
            </Button>
          )}
        </Right>
      </Actions>
    </View>
  )
}

const Actions = styled.View`
  margin-left: 5px;
  padding: ${(props) => props.theme.containerPadding}px 10px;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  height: 55;
  ${(props) => props.theme.borderBottom};
`

const Left = styled.View`
  flex-direction: row;
`

const Middle = styled.View`
  position: absolute;
  left: 0;
  right: 0;
  align-items: center;
`

const Right = styled.View`
  flex-direction: row;
  align-items: center;
  height: 35;
  flex-grow: 0.33;
  justify-content: flex-end;
`

const Action = styled(IconButton)`
  padding-left: 8px;
  align-items: flex-end;
  color: ${({theme}) => theme.paragraphs};
`

export default createFragmentContainer(ListingItemActions, {
  listing: graphql`
    fragment ListingItemActions_listing on Listing {
      id
      user {
        id
      }
      liked
      soldOut
    }
  `,
})
