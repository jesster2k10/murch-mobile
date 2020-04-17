/* eslint-disable react-native/no-inline-styles */
import React, {useState, useEffect} from 'react'
import {RefreshControl, Animated} from 'react-native'
import {createFragmentContainer, graphql} from 'react-relay'
import {Query} from 'components'
import {truncate} from 'utils/strings'
import {useNavigation} from '@react-navigation/native'
import ListingItemMedia from 'components/listings/item/ListingItemMedia'
import {LikeListingMutation, BookmarkListingMutation} from 'mutations'
import {useHeaderHeight} from '@react-navigation/stack'
import {DetailListing_listing} from 'generated/DetailListing_listing.graphql'
import {DetailListing_viewer} from 'generated/DetailListing_viewer.graphql'
import DetailListingDescription from './DetailListingDescription'
import DetailListingActions from './DetailListingActions'
import DetailListingFooter from './DetailListingFooter'
import DetailListingRelatedItems from './DetailListingRelatedItems'
import DetailListingShop from './DetailListingShop'
import DetailListingHeader from './DetailListingHeader'

interface DetailListingProps {
  listing: DetailListing_listing
  viewer?: DetailListing_viewer | null
  retry?: any
}

const DETAIL_LISTING_QUERY = graphql`
  query DetailListingQuery($listingId: ID!) {
    listing: node(id: $listingId) {
      ... on Listing {
        ...DetailListingRelatedItems_listing
      }
    }

    viewer {
      ...DetailListingRelatedItems_viewer
    }
  }
`

const DetailListing = ({listing, retry, viewer = null}: DetailListingProps) => {
  const {setOptions} = useNavigation()
  const [activeMediaIndex, setActiveMediaIndex] = useState(0)
  const headerHeight = useHeaderHeight()
  const [scrollY] = useState(new Animated.Value(0))
  const refreshControl = <RefreshControl onRefresh={retry} refreshing={false} />
  const onLike = LikeListingMutation.useCommit(listing)
  const onBookmark = BookmarkListingMutation.useCommit(listing)

  useEffect(() => {
    setOptions({title: truncate(listing.title, 35)})
  }, [listing, setOptions])
  return (
    <>
      <DetailListingHeader scrollY={scrollY} />
      <Animated.ScrollView
        refreshControl={refreshControl}
        showsVerticalScrollIndicator={false}
        onScroll={Animated.event([
          {nativeEvent: {contentOffset: {y: scrollY}}},
        ])}
        contentContainerStyle={{paddingBottom: 10}}>
        <ListingItemMedia
          listing={listing}
          activeIndex={activeMediaIndex}
          setActiveIndex={setActiveMediaIndex}
          onLike={onLike}
          extraHeight={headerHeight}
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
        <Query query={DETAIL_LISTING_QUERY} variables={{listingId: listing.id}}>
          {({props, loading}) => (
            <DetailListingRelatedItems
              listing={props && props.listing}
              viewer={props && props.viewer}
              loading={loading}
            />
          )}
        </Query>
      </Animated.ScrollView>
      <DetailListingFooter listing={listing} viewerId={viewer?.id} />
    </>
  )
}

export default createFragmentContainer(DetailListing, {
  listing: graphql`
    fragment DetailListing_listing on Listing {
      id
      title
      ...DetailListingActions_listing
      ...DetailListingDescription_listing
      ...DetailListingShop_listing
      ...DetailListingFooter_listing
      ...ListingItemMedia_listing
    }
  `,
  viewer: graphql`
    fragment DetailListing_viewer on User {
      id
      ...ListingCard_viewer
    }
  `,
})
