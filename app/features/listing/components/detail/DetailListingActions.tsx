import React from 'react'
import {DetailListing_listing} from 'generated/DetailListing_listing.graphql'
import {Pagination, IconButton, BookmarkButton, HStack} from 'components'
import styled from 'styled-components/native'
import {LikeButton} from 'components/buttons/LikeButton'
import {ListingActions} from 'navigation/actions'

interface DetailListingActionsProps {
  listing: DetailListing_listing
  activeMediaIndex: number
  onLike: (liked: boolean) => void
  onBookmark: (bookmarked: boolean) => void
}

const DetailListingActions = ({
  listing,
  activeMediaIndex,
  onLike,
  onBookmark,
}: DetailListingActionsProps) => {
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
          <Action icon="mail" type="feather" size={30} />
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

export default DetailListingActions
