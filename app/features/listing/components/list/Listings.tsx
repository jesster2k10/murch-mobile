import React from 'react'
import {View, Text} from 'react-native'
import {
  graphql,
  createPaginationContainer,
  RelayPaginationProp,
} from 'react-relay'
import {ListingGrid} from 'components'
import {Listings_category} from 'generated/Listings_category.graphql'
import {useFetchMore} from 'store/hooks'
import {ListingActions} from 'navigation/actions'
import isEmpty from 'lodash/isEmpty'
import ListingsHeader from './ListingsHeader'

interface ListingsProps {
  category?: Listings_category | null
  loading?: boolean
  error?: any
  relay: RelayPaginationProp
  retry?: any
}

const Listings = ({
  category = null,
  loading,
  error,
  relay,
  retry,
}: ListingsProps) => {
  const [fetchMore, fetchMoreLoading] = useFetchMore(relay)
  const listings = category?.listings?.edges
    ?.map(edge => edge?.node)
    .filter(node => !isEmpty(node))

  console.log(category)

  return (
    <ListingGrid
      listings={listings}
      loading={loading}
      error={error} 
      retry={retry}
      fetchMore={fetchMore}
      fetchMoreLoading={fetchMoreLoading}
      onPress={ListingActions.pushToListing}
      ListHeaderComponent={category && <ListingsHeader category={category} />}
      display="card"
    />
  )
}

export default createPaginationContainer(
  Listings,
  {
    category: graphql`
      fragment Listings_category on Category
        @argumentDefinitions(
          count: {type: "Int", defaultValue: 10}
          cursor: {type: "String"}
        ) {
        id
        listings(first: $count, after: $cursor)
          @connection(key: "Listings_listings") {
          edges {
            node {
              ...ListingCard_listing
            }
          }
        }
        ...ListingsHeader_category
      }
    `,
  },
  {
    getVariables: (_, {count, cursor}) => ({count, cursor}),
    query: graphql`
      query ListingsPaginationQuery(
        $categoryId: ID!
        $count: Int!
        $cursor: String
      ) {
        category: node(id: $categoryId) {
          ... on Category {
            ...Listings_category @arguments(count: $count, cursor: $cursor)
          }
        }
      }
    `,
  },
)
