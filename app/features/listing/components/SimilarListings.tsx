import React from 'react'
import {graphql, createPaginationContainer, RelayPaginationProp} from 'react-relay'
import {ListingGrid} from 'components'
import {SimilarListings_listing} from 'generated/SimilarListings_listing.graphql'
import {useFetchMore} from 'store/hooks'
import {ListingActions} from 'navigation/actions'
import isEmpty from 'lodash/isEmpty'

interface SimilarListingsProps {
  listing?: SimilarListings_listing
  loading?: boolean
  error?: any
  retry?: any
  relay: RelayPaginationProp
}

const SimilarListings = ({
  listing,
  loading,
  error,
  retry,
  relay,
}: SimilarListingsProps) => {
  const [fetchMore, fetchMoreLoading] = useFetchMore(relay)
  const listings = listing?.similarListings?.edges
    ?.map(edge => edge?.node)
    .filter(node => !isEmpty(node))

  return (
    <ListingGrid
      listings={listings}
      loading={loading}
      error={error} 
      retry={retry}
      fetchMore={fetchMore}
      fetchMoreLoading={fetchMoreLoading}
      onPress={ListingActions.pushToListing}
      display="card"
    />
  )
}

export default createPaginationContainer(
  SimilarListings,
  {
    listing: graphql`
      fragment SimilarListings_listing on Listing
        @argumentDefinitions(
          count: {type: "Int", defaultValue: 25}
          cursor: {type: "String"}
        ) {
        similarListings(first: $count, after: $cursor) @connection(key: "SimilarListings_similarListings") {
          edges {
            node {
              ...ListingCard_listing
            }
          }
        }
      }
    `,
  },
  {
    getVariables: (_, {count, cursor}) => ({count, cursor}),
    query: graphql`
      query SimilarListingsPaginationQuery(
        $listingId: ID!
        $count: Int!
        $cursor: String
      ) {
        listing: node(id: $listingId) {
          ... on Listing {
            ...SimilarListings_listing
              @arguments(count: $count, cursor: $cursor)
          }
        }
      }
    `,
  },
)
