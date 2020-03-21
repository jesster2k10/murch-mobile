import {graphql} from 'react-relay'
import {mutate, useMutationCommit} from 'store/mutations'
import {
  DeleteMediaMutationVariables,
  DeleteMediaMutationResponse,
} from 'generated/DeleteMediaMutation.graphql'

const mutation = graphql`
  mutation DeleteMediaMutation($listingId: ID!, $position: Int!) {
    deleteMedia(input: {listingId: $listingId, position: $position}) {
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

function commit(variables: DeleteMediaMutationVariables) {
  return mutate({
    variables,
    mutation,
  })
}

function useCommit() {
  return useMutationCommit<
    DeleteMediaMutationVariables,
    DeleteMediaMutationResponse
  >(variables => commit(variables))
}

export default {commit, useCommit}
