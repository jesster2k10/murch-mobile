import {graphql} from 'react-relay'
import {mutate, useMutationCommit} from 'store/mutations'
import {CreateCommentMutationVariables} from 'generated/CreateCommentMutation.graphql'

const mutation = graphql`
  mutation CreateCommentMutation(
    $commentableType: CommentableTypeEnum!
    $commentableId: ID!
    $content: String!
  ) {
    createComment(
      input: {
        commentableType: $commentableType
        commentableId: $commentableId
        content: $content
      }
    ) {
      commentEdge {
        node {
          ...CommentListItem_comment
        }
      }
    }
  }
`

function commit(variables: CreateCommentMutationVariables) {
  return mutate({
    mutation,
    variables,
    configs: [
      {
        type: 'RANGE_ADD',
        parentID: variables.commentableId,
        connectionInfo: [
          {
            key: 'CommentsList_comments',
            rangeBehavior: 'append',
          },
        ],
        edgeName: 'commentEdge',
      },
    ],
  }).catch(() => {})
}

function useCommit() {
  return useMutationCommit<CreateCommentMutationVariables>(vars => commit(vars))
}

export default {commit, useCommit}
