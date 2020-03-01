import {graphql} from 'react-relay'
import {
  SignInMutationVariables,
  SignInMutationResponse,
} from 'generated/SignInMutation.graphql'
import {mutate} from 'store/mutations'

const mutation = graphql`
  mutation SignInMutation($email: String!, $password: String!) {
    signIn(input: {email: $email, password: $password}) {
      user {
        id
        name
        username
        bio
        avatar
      }

      authToken {
        tokenType
        client
        uid
        expiry
        accessToken
      }

      error
    }
  }
`

function commit(variables: SignInMutationVariables) {
  return mutate<SignInMutationResponse>({
    mutation,
    variables,
  })
}

export default {commit}
