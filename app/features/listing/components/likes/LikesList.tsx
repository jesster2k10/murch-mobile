import React from 'react'
import {View, Text, ListRenderItemInfo} from 'react-native'
import {
  createPaginationContainer,
  graphql,
  RelayPaginationProp,
} from 'react-relay'
import {LikesList_listing} from 'generated/LikesList_listing.graphql'
import {List} from 'components'
import {useFetchMore} from 'store/relay'
import UserListItem from 'components/user/list/UserListItem'

interface LikesListProps {
  listing: LikesList_listing
  loading: boolean
  error?: any
  retry?: any
  relay: RelayPaginationProp
  viewer?: {id: string}
}

const LikesList = ({
  loading,
  error,
  retry,
  listing,
  relay,
  viewer,
}: LikesListProps) => {
  const users = listing?.likes?.edges
    ?.map(edge => edge?.node)
    .filter(node => node !== undefined && node !== null)
  const keyExtractor = (item: any) => item.id || item.__id
  const renderItem = ({item}: ListRenderItemInfo<any>) => (
    <UserListItem user={item} viewer={viewer} action="follow" />
  )
  const [fetchMore, fetchMoreLoading] = useFetchMore(relay)
  return (
    <List
      data={users}
      loading={loading}
      error={error}
      retry={retry}
      fetchMore={fetchMore}
      fetchMoreLoading={fetchMoreLoading}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
    />
  )
}

export default createPaginationContainer(
  LikesList,
  {
    listing: graphql`
      fragment LikesList_listing on Listing
        @argumentDefinitions(
          count: {type: "Int", defaultValue: 10}
          cursor: {type: "String"}
        ) {
        id
        likes(first: $count, after: $cursor)
          @connection(key: "LikesList_likes") {
          edges {
            node {
              ...UserListItem_user
            }
          }
        }
      }
    `,
  },
  {
    getVariables: ({listing}, {count, cursor}) => ({
      count,
      cursor,
      listingId: listing.id,
    }),
    query: graphql`
      query LikesListPaginationQuery(
        $count: Int!
        $cursor: String
        $listingId: ID!
      ) {
        node(id: $listingId) {
          ... on Listing {
            ...LikesList_listing @arguments(count: $count, cursor: $cursor)
          }
        }
      }
    `,
  },
)
