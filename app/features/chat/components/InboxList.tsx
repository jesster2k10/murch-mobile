import React from 'react'
import {
  createPaginationContainer,
  graphql,
  RelayPaginationProp,
} from 'react-relay'
import {useFetchMore} from 'relay/hooks'
import {List} from 'components'
import isEmpty from 'lodash/isEmpty'
import {InboxList_viewer} from 'generated/InboxList_viewer.graphql'
import {ListRenderItemInfo} from 'react-native'
import InboxListItem from './InboxListItem'

interface InboxListProps {
  viewer?: InboxList_viewer
  loading?: boolean
  error?: any
  retry?: any
  relay: RelayPaginationProp
}

const InboxList = ({viewer, loading, error, retry, relay}: InboxListProps) => {
  const [fetchMore, fetchMoreLoading] = useFetchMore(relay)
  const chats = viewer?.chats?.edges
    ?.map((edge) => edge?.node)
    .filter((node) => !isEmpty(node))
  const renderItem = ({item}: ListRenderItemInfo<any>) => (
    <InboxListItem chat={item} />
  )
  return (
    <List
      data={chats}
      loading={loading}
      error={error}
      retry={retry}
      fetchMore={fetchMore}
      fetchMoreLoading={fetchMoreLoading}
      renderItem={renderItem}
      emptyStateIconVisible
      emptyStateIcon="inbox"
      emptyStateIconType="antd"
      emptyStateTitle="You have no messages yet"
      emptyStateMessage="The inbox is the place for any communication about the items you are selling, or buying."
    />
  )
}

export default createPaginationContainer(
  InboxList,
  {
    viewer: graphql`
      fragment InboxList_viewer on User
        @argumentDefinitions(
          count: {type: "Int", defaultValue: 10}
          cursor: {type: "String"}
        ) {
        chats(first: $count, after: $cursor)
          @connection(key: "InboxList_chats") {
          edges {
            node {
              ...InboxListItem_chat
            }
          }
        }
      }
    `,
  },
  {
    getVariables: (_, {count, cursor}) => ({count, cursor}),
    query: graphql`
      query InboxListPaginationQuery($count: Int!, $cursor: String) {
        viewer {
          ...InboxList_viewer @arguments(count: $count, cursor: $cursor)
        }
      }
    `,
  },
)
