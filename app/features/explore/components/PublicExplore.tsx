import React from 'react'
import {
  graphql,
  createPaginationContainer,
  RelayPaginationProp,
} from 'react-relay'
import {PublicExplore_query} from 'generated/PublicExplore_query.graphql'
import {ListingGrid, Section} from 'components'
import {isEmpty} from 'lodash'
import {useFetchMore} from 'relay/hooks'
import {ListingActions} from 'navigation/actions'

interface PublicExploreProps {
  query?: PublicExplore_query
  loading?: boolean
  error?: any
  retry?: any
  relay: RelayPaginationProp
}

const PublicExplore = ({
  query,
  loading,
  error,
  retry,
  relay,
}: PublicExploreProps) => {
  const data =
    query?.listings?.edges
      ?.map((edge) => edge?.node)
      .filter((node) => !isEmpty(node)) || []
  const [fetchMore, fetchMoreLoading] = useFetchMore(relay)
  const header = (
    <Section
      title="Popular Listings"
      message="Sign up to get your own personalised for-you feed."
    />
  )

  return (
    <ListingGrid
      listings={data}
      display="card"
      loading={loading}
      error={error}
      retry={retry}
      fetchMore={fetchMore}
      fetchMoreLoading={fetchMoreLoading}
      onPress={ListingActions.goToListing}
      ListHeaderComponent={header}
    />
  )
}

export default createPaginationContainer(
  PublicExplore,
  {
    query: graphql`
      fragment PublicExplore_query on Query
        @argumentDefinitions(
          count: {type: "Int", defaultValue: 20}
          cursor: {type: "String"}
        ) {
        listings(first: $count, after: $cursor)
          @connection(key: "PublicExplore_listings") {
          edges {
            node {
              id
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
      query PublicExplorePaginationQuery($count: Int!, $cursor: String) {
        ...PublicExplore_query @arguments(count: $count, cursor: $cursor)
      }
    `,
  },
)
