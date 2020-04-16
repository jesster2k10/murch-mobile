import React from 'react'
import {
  createPaginationContainer,
  graphql,
  RelayPaginationProp,
} from 'react-relay'
import {List} from 'components'
import isEmpty from 'lodash/isEmpty'
import UserListItem from 'components/user/list/UserListItem'
import {useFetchMore} from 'relay/hooks'
import {ListRenderItemInfo} from 'react-native'
import {UserFollowingList_user} from 'generated/UserFollowingList_user.graphql'

interface UserFollowingListProps {
  user?: UserFollowingList_user
  loading?: boolean
  error?: any
  relay: RelayPaginationProp
  retry?: any
}

const UserFollowingList = ({
  user,
  error,
  loading,
  relay,
  retry,
}: UserFollowingListProps) => {
  const users =
    user?.following?.edges
      ?.map((edge) => edge?.node)
      .filter((node) => !isEmpty(node)) || []
  const renderItem = ({item}: ListRenderItemInfo<any>) => {
    return <UserListItem user={item} />
  }
  const keyExtractor = (item: any) => String(item.id)
  const [fetchMore, fetchMoreLoading] = useFetchMore(relay)
  return (
    <List
      data={users}
      loading={loading}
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
    user: graphql`
      fragment UserFollowingList_user on User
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
      query UserFollowingListPaginationQuery(
        $count: Int!
        $cursor: String!
        $userId: ID!
      ) {
        user: node(id: $userId) {
          ...UserFollowingList_user @arguments(count: $count, cursor: $cursor)
        }
      }
    `,
  },
)
