import {graphql} from 'react-relay'
import {FollowUserMutationVariables} from 'generated/FollowUserMutation.graphql'
import {mutate, useMutationCommit} from 'store/mutations'

const mutation = graphql`
  mutation FollowUserMutation($userId: ID!, $followed: Boolean!) {
    followUser(input: {userId: $userId, followed: $followed}) {
      user {
        id
        follows
        followersCount
      }
    }
  }
`

function commit(variables: FollowUserMutationVariables) {
  return mutate({
    mutation,
    variables,
    optimisticResponse: {
      followUser: {
        user: {
          id: variables.userId,
          follows: variables.followed,
        },
      },
    },
  }).catch(() => {})
}

function useCommit() {
  return useMutationCommit<FollowUserMutationVariables>((vars) => commit(vars))
}

export default {commit, useCommit}
