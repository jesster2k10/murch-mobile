import {graphql} from 'react-relay'
import {CreateChatMessageMutationVariables} from 'generated/CreateChatMessageMutation.graphql'
import {mutate, useMutationCommit} from '../helper'

const mutation = graphql`
  mutation CreateChatMessageMutation(
    $content: String
    $uuid: Uuid
    $chatId: ID!
    $blobIds: [String!]
  ) {
    createChatMessage(
      input: {
        content: $content
        chatId: $chatId
        uuid: $uuid
        blobIds: $blobIds
      }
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
            avatar {
              url
            }
          }
          system: systemMessage
          media {
            url
            type
          }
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
  return useMutationCommit<CreateChatMessageMutationVariables>((vars) =>
    commit(vars),
  )
}

export default {commit, useCommit}
