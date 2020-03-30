import React from 'react'
import {DetailListingActions_listing} from 'generated/DetailListingActions_listing.graphql'
import {Pagination, IconButton, BookmarkButton, HStack} from 'components'
import styled from 'styled-components/native'
import {LikeButton} from 'components/buttons/LikeButton'
import {ListingActions} from 'navigation/actions'
import {graphql, createFragmentContainer} from 'react-relay'
import {CreateChat as CreateChatMutation} from 'mutations'

interface DetailListingActionsProps {
  listing: DetailListingActions_listing
  activeMediaIndex: number
  onLike: (liked: boolean) => void
  onBookmark: (bookmarked: boolean) => void
  viewerId?: string
}

const DetailListingActions = ({
  listing,
  activeMediaIndex,
  onLike,
  onBookmark,
  viewerId,
}: DetailListingActionsProps) => {
  const createChat = CreateChatMutation.useCommit(listing)
  const isCurrentUser = listing.user.id === viewerId
  return (
    <ActionBar>
      <Actions>
        <HStack>
          <LikeButton liked={listing.liked} onLike={onLike} />
          <Action
            icon="message-circle"
            type="feather"
            size={30}
            onPress={() => ListingActions.goToListingComments(listing)}
          />
          {!isCurrentUser && (
            <Action icon="mail" type="feather" size={30} onPress={createChat} />
          )}
        </HStack>
        <PaginationContainer>
          <Pagination
            activeIndex={activeMediaIndex}
            length={listing.media.length}
          />
        </PaginationContainer>
        <BookmarkButton
          bookmarked={listing.bookmarked}
          onBookmark={onBookmark}
          size={28}
        />
      </Actions>
    </ActionBar>
  )
}

const PaginationContainer = styled.View`
  position: absolute;
  left: 0;
  right: 0;
  align-items: center;
  padding-top: 10px;
  padding-bottom: 10px;
`

const ActionBar = styled.View`
  margin-top: 15px;
  margin-left: 10px;
  margin-right: 15px;
`

const Actions = styled.View`
  margin-left: 5px;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`

const Action = styled(IconButton)`
  padding-left: 8px;
  align-items: flex-end;
`

export default createFragmentContainer(DetailListingActions, {
  listing: graphql`
    fragment DetailListingActions_listing on Listing {
      id
      bookmarked
      liked
      media(variant: large) {
        url
        type
        position
      }
      user {
        id
      }
    }
  `,
})
