import {graphql} from 'react-relay'
import {
  CreateMediaMutationVariables,
  CreateMediaMutationResponse,
} from 'generated/CreateMediaMutation.graphql'
import {mutate, useMutationCommit} from '../helper'

const mutation = graphql`
  mutation CreateMediaMutation(
    $listingId: ID!
    $position: Int!
    $blobId: String!
  ) {
    createMedia(
      input: {listingId: $listingId, position: $position, blobId: $blobId}
    ) {
      listing {
        id
        media {
          url
          position
        }
      }
    }
  }
`

function commit(variables: CreateMediaMutationVariables) {
  return mutate<CreateMediaMutationResponse>({
    variables,
    mutation,
  })
}

function useCommit() {
  return useMutationCommit<
    CreateMediaMutationVariables,
    CreateMediaMutationResponse
  >(variables => commit(variables))
}

export default {commit, useCommit}
