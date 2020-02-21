import React, {useState, useCallback, memo} from 'react'
import {createFragmentContainer, graphql} from 'react-relay'
import {ListingItem_listing} from 'generated/ListingItem_listing.graphql'
import {Pagination} from 'components/lists'
import {LikeListingMutation, BookmarkListingMutation} from 'mutations'
import ListingItemComments from './ListingItemComments'
import ListingItemTopBar from './ListingItemTopBar'
import ListingItemMedia from './ListingItemMedia'
import ListingItemActions from './ListingItemActions'
import ListingItemDescription from './ListingItemDescription'
import ListingItemLikes from './ListingItemLikes'
import isEmpty from 'lodash/isEmpty'

interface ListingItemProps {
  listing: ListingItem_listing
  viewed?: boolean
}

const ListingItem = memo(({listing}: ListingItemProps) => {
  const [activeMediaIndex, setActiveMediaIndex] = useState(0)
  const likeListing = LikeListingMutation.useCommit(listing)
  const bookmarkListing = useCallback(
    async (bookmarked: boolean) => {
      BookmarkListingMutation.commit({
        listingId: listing.id,
        bookmarked,
      })
    },
    [listing],
  )
  return (
    <>
      <ListingItemTopBar listing={listing} onBookmark={bookmarkListing} />
      <ListingItemMedia
        listing={listing}
        activeIndex={activeMediaIndex}
        setActiveIndex={setActiveMediaIndex}
        onLike={() => likeListing(true)}
      />
      <ListingItemActions listing={listing} onLike={likeListing}>
        <Pagination
          activeIndex={activeMediaIndex}
          length={listing.media.length}
        />
      </ListingItemActions>
      <ListingItemLikes listing={listing} />
      <ListingItemDescription listing={listing} />
      {!isEmpty(listing.comments?.nodes) && (
        <ListingItemComments listing={listing} />
      )}
    </>
  )
})

export default createFragmentContainer(ListingItem, {
  listing: graphql`
    fragment ListingItem_listing on Listing {
      id
      title
      description
      liked
      soldOut
      price
      compareAtPrice
      priceVaries
      currency
      bookmarked
      thumbs: media(variant: small) {
        url
        type
        position
      }
      media(variant: large) {
        url
        type
        position
      }
      user {
        id
        username
      }
      likesCount
      likes(first: 2) {
        nodes {
          id
          username
          avatar
        }
      }
      comments(last: 1) {
        nodes {
          id
          content
          user {
            id
            username
          }
        }
      }
    }
  `,
})
