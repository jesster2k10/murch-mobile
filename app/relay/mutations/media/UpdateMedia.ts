import {graphql} from 'react-relay'
import {
  UpdateMediaMutationVariables,
  UpdateMediaMutationResponse,
} from 'generated/UpdateMediaMutation.graphql'
import {mutate, useMutationCommit} from '../helper'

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
