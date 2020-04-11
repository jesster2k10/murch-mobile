import React from 'react'
import {
  createPaginationContainer,
  graphql,
  RelayPaginationProp,
} from 'react-relay'
import {OfferList_viewer} from 'generated/OfferList_viewer.graphql'
import {useFetchMore} from 'relay/hooks'
import isEmpty from 'lodash/isEmpty'
import {List} from 'components'

interface OfferListProps {
  viewer?: OfferList_viewer | null
  retry?: any
  error?: any
  loading?: boolean
  relay: RelayPaginationProp
  type: 'sent' | 'received'
}

const OfferList = ({viewer, retry, error, loading, relay}: OfferListProps) => {
  const [fetchMore, fetchMoreLoading] = useFetchMore(relay)
  const offers = viewer?.offers?.edges
    ?.map(edge => edge?.node)
    .filter(node => !isEmpty(node))

  return (
    <List
      data={offers}
      retry={retry}
      error={error}
      loading={loading}
      fetchMore={fetchMore}
      fetchMoreLoading={fetchMoreLoading}
      emptyStateIcon="dollar-sign"
      emptyStateTitle="Offers"
      emptyStateIconVisible
    />
  )
}

export default createPaginationContainer(
  OfferList,
  {
    viewer: graphql`
      fragment OfferList_viewer on User
        @argumentDefinitions(
          count: {type: "Int", defaultValue: 10}
          cursor: {type: "String"}
          filter: {type: "OfferFilter", defaultValue: "ALL"}
        ) {
        offers(first: $count, after: $cursor, filter: $filter)
          @connection(key: "OfferList_offers") {
          edges {
            node {
              ...OfferListItem_offer
            }
          }
        }
      }
    `,
  },
  {
    getVariables: (_, {count, cursor}) => ({count, cursor}),
    query: graphql`
      query OfferListPaginationQuery($count: Int!, $cursor: String) {
        viewer {
          ...OfferList_viewer @arguments(count: $count, cursor: $cursor)
        }
      }
    `,
  },
)
