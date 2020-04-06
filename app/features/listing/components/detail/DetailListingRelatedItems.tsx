import React from 'react'
import {createFragmentContainer, graphql} from 'react-relay'
import {DetailListingRelatedItems_listing} from 'generated/DetailListingRelatedItems_listing.graphql'
import {ListingCarousel} from 'components'
import styled from 'styled-components/native'
import get from 'lodash/get'

interface DetailListingRelatedItemsProps {
  listing: DetailListingRelatedItems_listing
}

const DetailListingRelatedItems = ({
  listing,
  viewer,
}: DetailListingRelatedItemsProps) => {
  const {shop} = listing
  const relatedItems: any = listing.similarListings?.nodes || []
  const otherItems: any = shop.listings.nodes?.filter(
    item => get(item, '__id') != listing?.id,
  )
  const recommendedItems: any = viewer?.recommendedListings?.nodes || []

  return (
    <Container>
      <SimilarItems listings={relatedItems} title="Similar listings" />
      <OtherItems
        listings={otherItems}
        title={`Other items by ${listing.user.name || listing.user.username}`}
      />
    </Container>
  )
}

const Container = styled.View`
  ${({theme}) => theme.bottomBottom};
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
      user {
        name
        username
      }
      shop {
        listings(first: 25) {
          nodes {
            ...ListingCard_listing
          }
        }
      }
      similarListings(first: 25) {
        nodes {
          ...ListingCard_listing
        }
      }
    }
  `,
})
