import {graphql} from 'react-relay-offline'
import {useMutation as useRelayMutation} from 'relay-hooks'
import {SignUpMutation} from 'generated/SignUpMutation.graphql'

const mutation = graphql`
  mutation SignUpMutation(
    $email: String!
    $password: String!
    $username: String!
    $birthday: ISO8601DateTime!
  ) {
    signUp(
      input: {
        email: $email
        password: $password
        username: $username
        dateOfBirth: $birthday
      }
    ) {
      user {
        ...User_user
      }

      authToken {
        refreshToken
        accessToken
      }

      errors {
        fullMessages
      }
    }
  }
`

function useMutation() {
  return useRelayMutation<SignUpMutation>(mutation)
}

export default {useMutation}
