import {graphql} from 'react-relay'
import {CreateChatMessageMutationVariables} from 'generated/CreateChatMessageMutation.graphql'
import {mutate, useMutationCommit} from 'store/mutations'

const mutation = graphql`
  mutation CreateChatMessageMutation(
    $content: String!
    $chatId: ID!
    $uuid: Uuid!
  ) {
    createChatMessage(
      input: {content: $content, chatId: $chatId, uuid: $uuid}
    ) {
      chat {
        id
        lastMessage {
          content
          read
        }
        lastActive: updatedAt
      }

      chatMessageEdge {
        node {
          _id: uuid
          text: content
          user: sender {
            _id: id
            username: name
            avatar
          }
          system: systemMessage
          createdAt
        }
      }

      errors {
        details
        fullMessages
      }
    }
  }
`

function commit(variables: CreateChatMessageMutationVariables) {
  return mutate({
    mutation,
    variables,
    configs: [
      {
        type: 'RANGE_ADD',
        parentID: variables.chatId,
        connectionInfo: [
          {
            key: 'Chat_messages',
            rangeBehavior: 'prepend',
          },
        ],
        edgeName: 'chatMessageEdge',
      },
    ],
  }).catch(() => {})
}

function useCommit() {
  return useMutationCommit<CreateChatMessageMutationVariables>(vars =>
    commit(vars),
  )
}

export default {commit, useCommit}
