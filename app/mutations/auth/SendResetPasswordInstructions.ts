import {graphql} from 'react-relay'
import {mutate, useMutationCommit} from 'store/mutations'
import {SendResetPasswordInstructionsMutationVariables, SendResetPasswordInstructionsMutationResponse} from 'generated/SendResetPasswordInstructionsMutation.graphql'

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