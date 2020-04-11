import {graphql} from 'react-relay'
import {LikeCommentMutationVariables} from 'generated/LikeCommentMutation.graphql'
import {useCallback} from 'react'
import {mutate} from '../helper'

const mutation = graphql`
  mutation LikeCommentMutation($commentId: ID!, $liked: Boolean!) {
    likeComment(input: {commentId: $commentId, liked: $liked}) {
      comment {
        id
        liked
      }
    }
  }
`

function commit(variables: LikeCommentMutationVariables) {
  return mutate({
    mutation,
    variables,
    optimisticResponse: {
      comment: {
        id: variables.commentId,
        liked: variables.liked,
      },
    },
  }).catch(() => {})
}

function useCommit(comment: any) {
  return useCallback(
    (liked: boolean) =>
      commit({
        commentId: comment.id,
        liked,
      }),
    [comment],
  )
}

export default {commit, useCommit}
