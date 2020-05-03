import {useState, useEffect} from 'react'
import {CreateChatMessage} from 'mutations'
import {Chat_chat} from 'generated/Chat_chat.graphql'
import {IMessage} from 'react-native-gifted-chat'
import {RelayPaginationProp} from 'react-relay'
import {useFetchMore} from 'relay/hooks'
import {useMultiUpload} from 'services'
import isEmpty from 'lodash/isEmpty'
import uniq from 'lodash/uniq'

interface UseChatProps {
  chat?: Chat_chat
  relay: RelayPaginationProp
}

function useChat(props: UseChatProps) {
  const {chat, relay} = props
  const attachmentCount = 6
  const [uris, setUris] = useState<Record<number, string | undefined>>({})
  const [blobIds, setBlobIds] = useState<string[]>([])
  const [uploadAttachment, {progress, status, data}] = useMultiUpload(
    attachmentCount,
  )
  const [fetchMore, fetchMoreLoading] = useFetchMore(relay)
  const [commit] = CreateChatMessage.useCommit()
  const edges = chat?.messages?.edges || []
  const nodes = edges
    ?.map((edge) => edge?.node!)
    .filter((node) => !isEmpty(node))
  const messages: IMessage[] = nodes
    .map((message) => ({
      ...message,
      _id: message._id!,
      createdAt: new Date(message.createdAt as string),
      user: {
        ...(message.user || {}),
        _id: message.user?._id!,
        avatar: message.user?.avatar?.url,
      },
    }))
    .reduce<IMessage[]>((initial, current) => {
      initial.push(current)

      if (!isEmpty(current.media)) {
        current.media?.forEach((media, index) => {
          const key = media.type === 'VIDEO' ? 'video' : 'image'
          initial.push({
            _id: `${current._id}-${key}-${index}`,
            [key]: media.url,
            createdAt: current.createdAt,
            user: current.user,
            text: '',
          } as IMessage)
        })
      }

      return initial
    }, [])

  const onSend = (sentMessages: IMessage[]) => {
    if (!chat) {
      return
    }

    const message = sentMessages[0]
    commit({
      chatId: chat.id,
      content: message.text,
      uuid: message._id,
      blobIds,
    })
    setBlobIds([])
    setUris({})
  }

  const uploadProgress = (index: number) => progress[index]
  const uploadStatus = (index: number) => status[index]
  const uploadData = (index: number) => data[index]
  const onChangeUri = (position: number, uri?: string) => {
    setUris({
      ...uris,
      [position]: uri,
    })
  }
  const onRemoveAttachment = (position: number) => {
    setBlobIds((old) => old.splice(position - 1, 1))
  }
  const uploading = Object.values(status).some(
    (status) => status === 'uploading',
  )

  useEffect(() => {
    const signedIds = Object.values(data)
      .map((response) => response?.signedId)
      .filter((item) => item !== undefined && item !== null) as string[]
    setBlobIds((old) => uniq([...old, ...(signedIds || [])]))
  }, [data])

  return {
    messages,
    fetchMore,
    fetchMoreLoading,
    onSend,
    attachmentCount,
    uploadAttachment,
    uploadProgress,
    uploadStatus,
    uploadData,
    onChangeUri,
    onRemoveAttachment,
    uris,
    uploading,
  }
}

export default useChat
