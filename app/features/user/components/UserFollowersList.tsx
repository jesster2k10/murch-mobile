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
import {UserFollowersList_user} from 'generated/UserFollowersList_user.graphql'

interface UserFollowersListProps {
  user?: UserFollowersList_user
  loading?: boolean
  error?: any
  relay: RelayPaginationProp
  retry?: any
}

const UserFollowersList = ({
  user,
  error,
  loading,
  relay,
  retry,
}: UserFollowersListProps) => {
  const users =
    user?.followers?.edges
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
  UserFollowersList,
  {
    user: graphql`
      fragment UserFollowersList_user on User
        @argumentDefinitions(
          count: {type: "Int", defaultValue: 10}
          cursor: {type: "String"}
        ) {
        followers(first: $count, after: $cursor)
          @connection(key: "UserFollowersList_followers") {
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
      query UserFollowersListPaginationQuery(
        $count: Int!
        $cursor: String!
        $userId: ID!
      ) {
        user: node(id: $userId) {
          ...UserFollowersList_user @arguments(count: $count, cursor: $cursor)
        }
      }
    `,
  },
)
