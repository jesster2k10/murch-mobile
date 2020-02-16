import React, {useCallback} from 'react'
import {
  createPaginationContainer,
  graphql,
  RelayPaginationProp,
} from 'react-relay'
import isEmpty from 'lodash/isEmpty'
import {Text, List} from 'components'
import {View, ListRenderItemInfo} from 'react-native'
import {FeedList_viewer} from 'generated/FeedList_viewer.graphql'
import ListingItem from 'components/listings/item/ListingItem'
import get from 'lodash/get'

interface FeedListProps {
  viewer?: FeedList_viewer
  loading?: boolean
  error?: any
  relay: RelayPaginationProp
}

const FeedList = ({viewer, loading, error, relay}: FeedListProps) => {
  const activities =
    viewer?.feed?.edges
      ?.map(edge => edge?.node)
      .filter(node => node?.targetType === 'LISTING')
      .filter(node => !isEmpty(node?.target)) || []

  const renderItem = ({item}: ListRenderItemInfo<any>) => {
    if (!item) return null
    return <ListingItem listing={item.target} />
  }
  const keyExtractor = (item: any) => String(item.id)
  const fetchMore = useCallback(() => {
    if (!relay.hasMore() || relay.isLoading()) {
      return
    }

    relay.loadMore(
      10, // Fetch the next 10 feed items
      error => {
        console.log(error)
      },
    )
  }, [relay])
  return (
    <List
      data={activities}
      keyExtractor={keyExtractor}
      loading={loading}
      error={error}
      renderItem={renderItem}
      retry={() => relay.refetchConnection(15)}
      fetchMore={fetchMore}
      fetchMoreLoading={relay.isLoading()}
    />
  )
}

export default createPaginationContainer(
  FeedList,
  {
    viewer: graphql`
      fragment FeedList_viewer on Viewer
        @argumentDefinitions(
          count: {type: "Int", defaultValue: 10}
          cursor: {type: "String"}
        ) {
        feed(first: $count, after: $cursor) @connection(key: "FeedList_feed") {
          edges {
            node {
              ... on Activity {
                id
                targetType
                target {
                  ... on Listing {
                    ...ListingItem_listing
                  }
                }
              }
            }
          }
        }
      }
    `,
  },
  {
    getVariables: (_, {count, cursor}, fragmentVariables) => ({
      count,
      cursor,
    }),
    query: graphql`
      query FeedListPaginationQuery($count: Int!, $cursor: String) {
        viewer {
          ...FeedList_viewer @arguments(count: $count, cursor: $cursor)
        }
      }
    `,
  },
)
