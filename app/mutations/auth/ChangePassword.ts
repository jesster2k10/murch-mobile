import {graphql} from 'react-relay'
import {mutate, useMutationCommit} from 'store/mutations'
import {ChangePasswordMutationVariables, ChangePasswordMutationResponse} from 'generated/ChangePasswordMutation.graphql'

const mutation = graphql`
  mutation ChangePasswordMutation(
    $password: String!,
    $passwordConfirmation: String!
  ) {
    changePassword(input: {
      password: $password,
      passwordConfirmation: $passwordConfirmation
    }) {
      changed
      
      errors {
        fullMessages
      }
    }
  }
`

function commit(variables: ChangePasswordMutationVariables) {
  return mutate({
     variables,
     mutation
  })
}

function useCommit() {
  return useMutationCommit<
    ChangePasswordMutationVariables,
    ChangePasswordMutationResponse
  >(variables => commit(variables)
}

export default {commit, useCommit}