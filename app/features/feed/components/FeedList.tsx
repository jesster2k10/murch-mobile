import React, {useCallback, useState} from 'react'
import {
  createPaginationContainer,
  graphql,
  RelayPaginationProp,
} from 'react-relay'
import isEmpty from 'lodash/isEmpty'
import {List} from 'components'
import ListingItem from 'components/listings/item/ListingItem'
import {useFetchMore} from 'relay/hooks'
import {FeedList_viewer} from 'generated/FeedList_viewer.graphql'
import {ViewToken, ListRenderItemInfo} from 'react-native'
import FeedListLoader from './FeedListLoader'

interface FeedListProps {
  viewer?: FeedList_viewer | null
  loading?: boolean
  error?: any
  relay: RelayPaginationProp
  retry?: any
}

const viewabilityConfig = {
  waitForInteraction: true,
  viewAreaCoveragePercentThreshold: 80,
}

const FeedList = ({
  viewer = null,
  loading,
  error,
  relay,
  retry,
}: FeedListProps) => {
  const [viewedItems, setViewedItems] = useState<ViewToken[]>([])
  const activities =
    viewer?.feed?.edges
      ?.map((edge) => edge?.node)
      .filter((node) => node?.targetType === 'LISTING')
      .filter((node) => !isEmpty(node?.target)) || []

  const renderItem = ({item}: ListRenderItemInfo<any>) => {
    if (!item) return null
    const viewed =
      viewedItems.filter((token) => token.key === item.id).length > 0
    return (
      <ListingItem
        viewerId={viewer?.id}
        listing={item.target}
        viewed={Boolean(viewed)}
      />
    )
  }
  const keyExtractor = (item: any) => String(item.id)
  const [fetchMore, fetchMoreLoading] = useFetchMore(relay)

  const onViewableItemsChanged = useCallback(
    ({viewableItems}: {viewableItems: ViewToken[]}) => {
      setViewedItems((oldItems) => oldItems.concat(viewableItems))
    },
    [],
  )
  return (
    <List
      data={activities}
      keyExtractor={keyExtractor}
      loading={loading}
      loadIfNotEmpty
      error={error}
      renderItem={renderItem}
      retry={retry}
      fetchMore={fetchMore}
      fetchMoreLoading={fetchMoreLoading}
      viewabilityConfig={viewabilityConfig}
      onViewableItemsChanged={onViewableItemsChanged}
      Loader={FeedListLoader}
    />
  )
}

export default createPaginationContainer(
  FeedList,
  {
    viewer: graphql`
      fragment FeedList_viewer on User
        @argumentDefinitions(
          count: {type: "Int", defaultValue: 10}
          cursor: {type: "String"}
        ) {
        id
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
