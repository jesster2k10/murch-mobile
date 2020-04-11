import {graphql} from 'react-relay'
import {SendResetPasswordInstructionsMutationVariables, SendResetPasswordInstructionsMutationResponse} from 'generated/SendResetPasswordInstructionsMutation.graphql'
import {mutate, useMutationCommit} from '../helper'

const mutation = graphql`
  mutation SendResetPasswordInstructionsMutation($email: String!) {
    sendResetPasswordInstructions(input: {email: $email}) {
      sent
    }
  }
`

function commit(variables: SendResetPasswordInstructionsMutationVariables) {
  return mutate<SendResetPasswordInstructionsMutationResponse>({
     variables,
     mutation
  })
}

function useCommit() {
  return useMutationCommit<
    SendResetPasswordInstructionsMutationVariables,
    SendResetPasswordInstructionsMutationResponse
  >(variables => commit(variables)
}

export default {commit, useCommit}