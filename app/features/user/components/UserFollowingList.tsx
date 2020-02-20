import React, {useCallback} from 'react'
import {View, Text, ListRenderItemInfo} from 'react-native'
import {
  createPaginationContainer,
  graphql,
  RelayPaginationProp,
} from 'react-relay'
import {UserFollowingList_viewer} from 'generated/UserFollowingList_viewer.graphql'
import {List} from 'components'
import isEmpty from 'lodash/isEmpty'
import UserListItem from 'components/user/list/UserListItem'
import {UserListItem_user} from 'generated/UserListItem_user.graphql'
import {useFetchMore} from 'store/relay'

interface UserFollowingListProps {
  viewer?: UserFollowingList_viewer
  loading?: boolean
  error?: any
  relay: RelayPaginationProp
  retry?: any
}

const UserFollowingList = ({
  viewer,
  error,
  loading,
  relay,
  retry,
}: UserFollowingListProps) => {
  const users =
    viewer?.following?.edges
      ?.map(edge => edge?.node)
      .filter(node => !isEmpty(node)) || []
  const renderItem = ({item}: ListRenderItemInfo<any>) => {
    return <UserListItem user={item} />
  }
  const keyExtractor = (item: any) => String(item.id)
  const [fetchMore, fetchMoreLoading] = useFetchMore(relay)
  return (
    <List
      data={users}
      loading={false}
      error={error}
      renderItem={renderItem}
      keyExtractor={keyExtractor}
      retry={retry}
      fetchMore={fetchMore}
      fetchMoreLoading={fetchMoreLoading}
    />
  )
}

export default createPaginationContainer(
  UserFollowingList,
  {
    viewer: graphql`
      fragment UserFollowingList_viewer on User
        @argumentDefinitions(
          count: {type: "Int", defaultValue: 10}
          cursor: {type: "String"}
        ) {
        following(first: $count, after: $cursor)
          @connection(key: "UserFollowingList_following") {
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
    getVariables: (_, {count, cursor}) => ({count, cursor}),
    query: graphql`
      query UserFollowingListPaginationQuery($count: Int!, $cursor: String!) {
        viewer {
          ...UserFollowingList_viewer @arguments(count: $count, cursor: $cursor)
        }
      }
    `,
  },
)
