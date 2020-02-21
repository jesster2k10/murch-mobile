import React from 'react'
import {ListRenderItemInfo, KeyboardAvoidingView} from 'react-native'
import {
  createPaginationContainer,
  graphql,
  RelayPaginationProp,
} from 'react-relay'
import {CommentsList_listing} from 'generated/CommentsList_listing.graphql'
import {useFetchMore} from 'store/hooks'
import isEmpty from 'lodash/isEmpty'
import {List} from 'components'
import {metrics} from 'theme'
import CommentListItem from './CommentListItem'
import CommentComposer from './CommentComposer'

interface CommentsListProps {
  loading: boolean
  error?: any
  retry?: any
  relay: RelayPaginationProp
  listing: CommentsList_listing
}

const CommentsList = ({
  loading,
  error,
  listing,
  relay,
  retry,
}: CommentsListProps) => {
  const comments = listing?.comments?.edges
    ?.map(edge => edge?.node)
    .filter(node => !isEmpty(node))
  const [fetchMore, fetchMoreLoading] = useFetchMore(relay)
  const renderItem = ({item}: ListRenderItemInfo<any>) => (
    <CommentListItem comment={item} />
  )

  return (
    <KeyboardAvoidingView
      behavior="padding"
      style={{flex: 1}}
      keyboardVerticalOffset={metrics.screenHeight * 0.1}>
      <List
        data={comments}
        renderItem={renderItem}
        fetchMore={fetchMore}
        fetchMoreLoading={fetchMoreLoading}
        loading={loading}
        error={error}
        retry={retry}
        emptyStateMessage="No comments yet"
        emptyStateIcon="chat-bubble-outline"
        emptyStateIconType="md"
        emptyStateIconVisible
      />
      <CommentComposer listing={listing} />
    </KeyboardAvoidingView>
  )
}

export default createPaginationContainer(
  CommentsList,
  {
    listing: graphql`
      fragment CommentsList_listing on Listing
        @argumentDefinitions(
          count: {type: "Int", defaultValue: 10}
          cursor: {type: "String"}
        ) {
        id
        comments(first: $count, after: $cursor)
          @connection(key: "CommentsList_comments") {
          edges {
            node {
              ...CommentListItem_comment
            }
          }
        }
      }
    `,
  },
  {
    getVariables: (_, {count, cursor}) => ({count, cursor}),
    query: graphql`
      query CommentsListPaginationQuery(
        $count: Int!
        $cursor: String
        $listingId: ID!
      ) {
        node(id: $listingId) {
          ... on Listing {
            ...CommentsList_listing @arguments(count: $count, cursor: $cursor)
          }
        }
      }
    `,
  },
)
