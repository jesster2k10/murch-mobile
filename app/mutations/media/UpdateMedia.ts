import {graphql} from 'react-relay'
import {mutate, useMutationCommit} from 'store/mutations'
import {
  UpdateMediaMutationVariables,
  UpdateMediaMutationResponse,
} from 'generated/UpdateMediaMutation.graphql'

const mutation = graphql`
  mutation UpdateMediaMutation(
    $listingId: ID!
    $currentPosition: Int!
    $updatedPosition: Int!
  ) {
    updateMedia(
      input: {
        listingId: $listingId
        currentPosition: $currentPosition
        updatedPosition: $updatedPosition
      }
    ) {
      listing {
        id
        media {
          type
          url
          position
        }
      }
    }
  }
`

function commit(variables: UpdateMediaMutationVariables) {
  return mutate<UpdateMediaMutationResponse>({
    variables,
    mutation,
  })
}

function useCommit() {
  return useMutationCommit<
    UpdateMediaMutationVariables,
    UpdateMediaMutationResponse
  >(variables => commit(variables))
}

export default {commit, useCommit}
