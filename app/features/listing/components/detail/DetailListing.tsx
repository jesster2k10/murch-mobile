import React, {useState, useEffect} from 'react'
import {RefreshControl} from 'react-native'
import {createFragmentContainer, graphql} from 'react-relay'
import {DetailListing_listing} from 'generated/DetailListing_listing.graphql'
import {truncate} from 'utils/strings'
import {DetailListing_viewer} from 'generated/DetailListing_viewer.graphql'
import styled from 'styled-components/native'
import {useNavigation} from '@react-navigation/native'
import ListingItemMedia from 'components/listings/item/ListingItemMedia'
import {LikeListingMutation, BookmarkListingMutation} from 'mutations'
import DetailListingDescription from './DetailListingDescription'
import DetailListingActions from './DetailListingActions'
import DetailListingFooter from './DetailListingFooter'
import DetailListingRelatedItems from './DetailListingRelatedItems'
import DetailListingShop from './DetailListingShop'

interface DetailListingProps {
  listing: DetailListing_listing
  viewer?: DetailListing_viewer | null
  retry?: any
}

const DetailListing = ({listing, retry, viewer = null}: DetailListingProps) => {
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
          viewerId={viewer?.id}
        />
        <DetailListingDescription listing={listing} />
        <DetailListingShop listing={listing} viewerId={viewer?.id} />
        <DetailListingRelatedItems listing={listing} />
      </Scroll>
      <DetailListingFooter listing={listing} viewerId={viewer?.id} />
    </>
  )
}

const Scroll = styled.ScrollView``

export default createFragmentContainer(DetailListing, {
  listing: graphql`
    fragment DetailListing_listing on Listing {
      id
      title
      ...DetailListingActions_listing
      ...DetailListingDescription_listing
      ...DetailListingRelatedItems_listing
      ...DetailListingShop_listing
      ...DetailListingFooter_listing
      ...ListingItemMedia_listing
    }
  `,
  viewer: graphql`
    fragment DetailListing_viewer on User {
      id
    }
  `,
})
