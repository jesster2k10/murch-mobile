import React, {memo} from 'react'
import {createFragmentContainer, graphql} from 'react-relay'
import {DetailListingRelatedItems_listing} from 'generated/DetailListingRelatedItems_listing.graphql'
import {DetailListingRelatedItems_viewer} from 'generated/DetailListingRelatedItems_viewer.graphql'
import {ListingCarousel} from 'components'
import {ListingActions} from 'navigation/actions'
import styled from 'styled-components/native'
import get from 'lodash/get'

interface DetailListingRelatedItemsProps {
  listing?: DetailListingRelatedItems_listing
  viewer?: DetailListingRelatedItems_viewer
  loading?: boolean
}

const DetailListingRelatedItems = memo(({
  listing,
  viewer,
  loading,
}: DetailListingRelatedItemsProps) => {
  const shop = listing?.shop
  const relatedItems: any = listing?.similarListings?.nodes || []
  const otherTitle = listing ? `Other items by ${listing.user.name || listing.user.username}` : 'Other item by this seller'
  const otherItems: any = shop?.listings.nodes?.filter(
    item => get(item, '__id') != listing?.id,
  )

  return (
    <Container>
      <SimilarItems
        loading={loading}
        listings={relatedItems}
        title="Similar listings"
        viewer={viewer}
        onMore={() => ListingActions.pushToSimilarListings(listing)}
      />
      <OtherItems
        listings={otherItems}
        loading={loading}
        title={otherTitle}
        viewer={viewer}
        onMore={() => ListingActions.pushToShopListings(shop)}
      />
    </Container>
  )
})

const Container = styled.View`
  ${({theme}) => theme.bottomBottom};
  padding-bottom: 25px;
`

const SimilarItems = styled(ListingCarousel)`
  margin-top: 25px;
  ${({theme}) => theme.borderTop}
`

const RecommendedItems = styled(ListingCarousel)`
  margin-top: -25px;
  ${({theme}) => theme.borderTop}
`

const OtherItems = styled(ListingCarousel)`
  margin-top: -25px;
  ${({theme}) => theme.borderTop}
`

export default createFragmentContainer(DetailListingRelatedItems, {
  listing: graphql`
    fragment DetailListingRelatedItems_listing on Listing {
      id
      title
      user {
        name
        username
      }
      shop {
        id
        user {
          name
          username
        }
        listings {
          nodes {
            ...ListingCard_listing
          }
        }
      }
      similarListings {
        nodes {
          ...ListingCard_listing
        }
      }
    }
  `,
  viewer: graphql`
    fragment DetailListingRelatedItems_viewer on User {
      ...ListingCard_viewer
    }
  `
})
