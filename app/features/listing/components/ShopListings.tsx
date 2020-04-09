import React from 'react'
import {
  graphql,
  createPaginationContainer,
  RelayPaginationProp,
} from 'react-relay'
import {ShopListings_shop} from 'generated/ShopListings_shop.graphql'
import {ListingGrid} from 'components'
import isEmpty from 'lodash/isEmpty'
import {useFetchMore} from 'store/hooks'
import {ListingActions} from 'navigation/actions'

interface ShopListingsProps {
  shop?: ShopListings_shop
  relay: RelayPaginationProp
  error?: any
  retry?: any
  loading?: boolean
}

const ShopListings = ({
  shop,
  relay,
  error,
  retry,
  loading,
}: ShopListingsProps) => {
  const [fetchMore, fetchMoreLoading] = useFetchMore(relay)
  const listings = shop?.listings?.edges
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
  ShopListings,
  {
    shop: graphql`
      fragment ShopListings_shop on Shop
        @argumentDefinitions(
          count: {type: "Int", defaultValue: 25}
          cursor: {type: "String"}
        ) {
        listings(first: $count, after: $cursor) @connection(key: "ShopListings_listings") {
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
      query ShopListingsPaginationQuery(
        $shopId: ID!
        $count: Int!
        $cursor: String
      ) {
        shop: node(id: $shopId) {
          ... on Shop {
            ...ShopListings_shop @arguments(count: $count, cursor: $cursor)
          }
        }
      }
    `,
  },
)
