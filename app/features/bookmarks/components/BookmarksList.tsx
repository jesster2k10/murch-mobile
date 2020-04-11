import React from 'react'
import {View, Text} from 'react-native'
import {
  createPaginationContainer,
  graphql,
  RelayPaginationProp,
} from 'react-relay'
import {BookmarksList_viewer} from 'generated/BookmarksList_viewer.graphql'
import {ListingGrid} from 'components'
import {useFetchMore} from 'relay/hooks'
import isEmpty from 'lodash/isEmpty'
import {ListingActions} from 'navigation/actions'

interface BookmarksListProps {
  viewer?: BookmarksList_viewer
  loading: boolean
  error?: any
  retry?: any
  relay: RelayPaginationProp
}

const BookmarksList = ({
  viewer,
  relay,
  loading,
  error,
  retry,
}: BookmarksListProps) => {
  const [fetchMore, fetchMoreLoading] = useFetchMore(relay)
  const bookmarks = viewer?.bookmarks?.edges
    ?.map(edge => edge?.node)
    .filter(node => !isEmpty(node))

  return (
    <ListingGrid
      listings={bookmarks}
      loading={loading}
      error={error}
      retry={retry}
      fetchMore={fetchMore}
      fetchMoreLoading={fetchMoreLoading}
      onPress={ListingActions.pushToListing}
    />
  )
}

export default createPaginationContainer(
  BookmarksList,
  {
    viewer: graphql`
      fragment BookmarksList_viewer on User
        @argumentDefinitions(
          count: {type: "Int", defaultValue: 10}
          cursor: {type: "String"}
        ) {
        bookmarks(first: $count, after: $cursor)
          @connection(key: "BookmarksList_bookmarks") {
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
      query BookmarksListPaginationQuery($count: Int!, $cursor: String) {
        viewer {
          ...BookmarksList_viewer @arguments(count: $count, cursor: $cursor)
        }
      }
    `,
  },
)
