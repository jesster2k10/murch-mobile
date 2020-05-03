import {graphql} from 'react-relay'
import {CreateChatMutationVariables} from 'generated/CreateChatMutation.graphql'
import {useCallback} from 'react'
import isEmpty from 'lodash/isEmpty'
import ProgressHUD from '@jesster2k10/rn-progress-hud'
import {ChatActions} from 'navigation/actions'
import {mutate} from '../helper'

const mutation = graphql`
  mutation CreateChatMutation($listingId: ID!) {
    createChat(input: {listingId: $listingId}) {
      chatEdge {
        node {
          ...InboxListItem_chat
        }
      }

      errors {
        details
        fullMessages
      }
    }
  }
`

function commit(variables: CreateChatMutationVariables) {
  return mutate({
    mutation,
    variables,
    configs: [
      {
        type: 'RANGE_ADD',
        connectionInfo: [
          {
            key: 'InboxList_chats',
            rangeBehavior: 'prepend',
          },
        ],
        edgeName: 'chatEdge',
      },
    ],
  }).catch(() => {})
}

function useCommit(listing: any) {
  return useCallback(async () => {
    ProgressHUD.show()
    try {
      const {
        // @ts-ignore
        createChat,
      } = await commit({listingId: listing.id})
      if (!isEmpty(createChat?.errors)) {
        ProgressHUD.show('Failed to create chat', 'error')
      } else {
        ProgressHUD.show('Created chat', 'success')
        ChatActions.goToChat(createChat?.chatEdge?.node)
      }
    } catch (error) {
      console.log(error)
      ProgressHUD.show('Failed to create chat', 'error')
    }
  }, [listing])
}

export default {commit, useCommit}
