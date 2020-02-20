import React from 'react'
import {ListRenderItemInfo} from 'react-native'
import {
  createPaginationContainer,
  graphql,
  RelayPaginationProp,
} from 'react-relay'
import {chunk} from 'utils/array'
import {List} from 'components'
import {ExploreGrid_viewer} from 'generated/ExploreGrid_viewer.graphql'
import ExploreGridEvenRow from './ExploreGridEvenRow'
import ExploreGridOddRow from './ExploreGridOddRow'
import {useFetchMore} from 'store/relay'

interface ExploreGridProps {
  relay: RelayPaginationProp
  viewer?: ExploreGrid_viewer
  loading?: boolean
  error?: any
  retry?: any
}

const ExploreGrid = ({
  relay,
  viewer,
  loading,
  error,
  retry,
}: ExploreGridProps) => {
  const items =
    viewer?.feed?.edges
      ?.map(edge => edge?.node)
      .filter(node => node !== undefined && node !== null) || []
  const chunks = chunk(items, 6, 3)
  const odds: number[] = []
  const renderItem = ({item, index}: ListRenderItemInfo<any>) => {
    const Component: any =
      index % 2 === 0 ? ExploreGridEvenRow : ExploreGridOddRow
    if (Math.abs(index % 2) === 1) {
      odds.push(index)
    }
    const position = Math.abs(odds.indexOf(index) % 2) === 0 ? 'right' : 'left'

    return <Component listings={item} index={index} position={position} />
  }
  const [fetchMore, fetchMoreLoading] = useFetchMore(relay)

  return (
    <List
      data={chunks}
      renderItem={renderItem}
      loading={loading}
      fetchMore={fetchMore}
      fetchMoreLoading={fetchMoreLoading}
      keyExtractor={(_, index) => `${index}`}
      showsVerticalScrollIndicator={false}
      error={error}
      retry={retry}
    />
  )
}

export default createPaginationContainer(
  ExploreGrid,
  {
    viewer: graphql`
      fragment ExploreGrid_viewer on User
        @argumentDefinitions(
          count: {type: "Int", defaultValue: 20}
          cursor: {type: "String"}
        ) {
        feed: exploreFeed(first: $count, after: $cursor)
          @connection(key: "ExploreGrid_feed") {
          edges {
            node {
              ...ListingGridItem_listing
            }
          }
        }
      }
    `,
  },
  {
    getVariables: (_, {count, cursor}) => ({count, cursor}),
    query: graphql`
      query ExploreGridPaginationQuery($count: Int!, $cursor: String) {
        viewer {
          ...ExploreGrid_viewer @arguments(count: $count, cursor: $cursor)
        }
      }
    `,
  },
)
