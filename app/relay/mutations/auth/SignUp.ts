import {graphql} from 'react-relay-offline'
import {useMutation as useRelayMutation} from 'relay-hooks'
import {SignUpMutation} from 'generated/SignUpMutation.graphql'

const mutation = graphql`
  mutation SignUpMutation(
    $email: String!
    $password: String!
    $username: String!
    $birthday: Date!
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
        uid
        accessToken
        client
        expiry
        tokenType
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
