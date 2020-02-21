import React, {useState, useEffect} from 'react'
import {RefreshControl} from 'react-native'
import {createFragmentContainer, graphql} from 'react-relay'
import {DetailListing_listing} from 'generated/DetailListing_listing.graphql'
import styled from 'styled-components/native'
import {useNavigation} from '@react-navigation/native'
import ListingItemMedia from 'components/listings/item/ListingItemMedia'
import {LikeListingMutation, BookmarkListingMutation} from 'mutations'
import DetailListingDescription from './DetailListingDescription'
import DetailListingActions from './DetailListingActions'
import DetailListingFooter from './DetailListingFooter'
import {truncate} from 'utils/strings'

interface DetailListingProps {
  listing: DetailListing_listing
  retry?: any
}

const DetailListing = ({listing, retry}: DetailListingProps) => {
  const [activeMediaIndex, setActiveMediaIndex] = useState(0)
  const refreshControl = <RefreshControl onRefresh={retry} refreshing={false} />
  const onLike = LikeListingMutation.useCommit(listing)
  const onBookmark = BookmarkListingMutation.useCommit(listing)
  const {setOptions} = useNavigation()
  useEffect(() => {
    setOptions({title: truncate(listing.title, 35)})
  }, [listing, setOptions])
  const scrollContentStyle = {
    paddingBottom: 100,
  }
  return (
    <>
      <Scroll
        refreshControl={refreshControl}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={scrollContentStyle}>
        <ListingItemMedia
          listing={listing}
          activeIndex={activeMediaIndex}
          setActiveIndex={setActiveMediaIndex}
          onLike={onLike}
        />
        <DetailListingActions
          listing={listing}
          activeMediaIndex={activeMediaIndex}
          onLike={onLike}
          onBookmark={onBookmark}
        />
        <DetailListingDescription listing={listing} />
      </Scroll>
      <DetailListingFooter listing={listing} />
    </>
  )
}

const Scroll = styled.ScrollView``

export default createFragmentContainer(DetailListing, {
  listing: graphql`
    fragment DetailListing_listing on Listing {
      id
      title
      description
      price
      compareAtPrice
      priceVaries
      currency
      bookmarked
      liked
      soldOut
      acceptsOffers
      categories {
        id
        name
      }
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
