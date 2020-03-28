import {graphql} from 'react-relay'
import {ReadChatMessagesMutationVariables} from 'generated/ReadChatMessagesMutation.graphql'
import {mutate} from 'store/mutations'

const mutation = graphql`
  mutation ReadChatMessagesMutation($chatId: ID!) {
    readChatMessages(input: {chatId: $chatId}) {
      chat {
        id
        lastMessage {
          id
          read
        }
      }
    }
  }
`

function commit(variables: ReadChatMessagesMutationVariables) {
  return mutate({
    variables,
    mutation,
  }).catch(() => {})
}

export default {commit}
