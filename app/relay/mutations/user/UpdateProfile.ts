import {graphql} from 'react-relay'
import {
  UpdateProfileMutationVariables,
  UpdateProfileMutationResponse,
} from 'generated/UpdateProfileMutation.graphql'
import {mutate, useMutationCommit} from '../helper'

const mutation = graphql`
  mutation UpdateProfileMutation(
    $name: String
    $username: String
    $firstName: String
    $lastName: String
    $birthday: ISO8601DateTime
    $avatarBlobId: String
    $shopAttributes: ShopAttributes
    $bio: String
  ) {
    updateProfile(
      input: {
        name: $name
        username: $username
        firstName: $firstName
        lastName: $lastName
        birthday: $birthday
        avatarBlobId: $avatarBlobId
        shopAttributes: $shopAttributes
        bio: $bio
      }
    ) {
      viewer {
        ...User_user
      }

      errors {
        fullMessages
      }
    }
  }
`

function commit(variables: UpdateProfileMutationVariables) {
  return mutate<UpdateProfileMutationResponse>({
    variables,
    mutation,
  })
}

function useCommit() {
  return useMutationCommit<
    UpdateProfileMutationVariables,
    UpdateProfileMutationResponse
  >((vars) => commit(vars))
}

export default {commit, useCommit}
