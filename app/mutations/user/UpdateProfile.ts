import {graphql} from 'react-relay'
import {
  UpdateProfileMutationVariables,
  UpdateProfileMutationResponse,
} from 'generated/UpdateProfileMutation.graphql'
import {mutate, useMutationCommit} from 'store/mutations'

const mutation = graphql`
  mutation UpdateProfileMutation(
    $name: String
    $username: String
    $firstName: String
    $lastName: String
    $dateOfBirth: Date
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
        dateOfBirth: $dateOfBirth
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
  >(vars => commit(vars))
}

export default {commit, useCommit}
