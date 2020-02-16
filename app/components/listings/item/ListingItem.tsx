import React, {useState} from 'react'
import {createFragmentContainer, graphql} from 'react-relay'
import {ListingItem_listing} from 'generated/ListingItem_listing.graphql'
import {Pagination} from 'components/lists'
import ListingItemTopBar from './ListingItemTopBar'
import ListingItemMedia from './ListingItemMedia'
import ListingItemActions from './ListingItemActions'
import ListingItemDescription from './ListingItemDescription'

interface ListingItemProps {
  listing: ListingItem_listing
}

const ListingItem = ({listing}: ListingItemProps) => {
  const [activeMediaIndex, setActiveMediaIndex] = useState(0)
  return (
    <>
      <ListingItemTopBar listing={listing} />
      <ListingItemMedia
        listing={listing}
        activeIndex={activeMediaIndex}
        setActiveIndex={setActiveMediaIndex}
      />
      <ListingItemActions listing={listing}>
        <Pagination
          activeIndex={activeMediaIndex}
          length={listing.media.length}
        />
      </ListingItemActions>
      <ListingItemDescription listing={listing} />
    </>
  )
}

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
    }
  `,
})
