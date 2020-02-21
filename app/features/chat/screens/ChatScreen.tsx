import React, {useEffect} from 'react'
import {graphql} from 'react-relay'
import {useRoute, useNavigation} from '@react-navigation/native'
import {Query, Container, NavigationButtons, NavigationButton} from 'components'
import Chat from '../components/Chat'

const CHAT_QUERY = graphql`
  query ChatScreenQuery($chatId: ID!) {
    node(id: $chatId) {
      ... on Chat {
        ...Chat_chat
      }
    }
  }
`

const ChatScreen = () => {
  // @ts-ignore
  const {params: {chatId, chat} = {}} = useRoute()
  const {setOptions} = useNavigation()

  setOptions({
    headerLeft: () => (
      <NavigationButtons>
        <NavigationButton type="back" />
      </NavigationButtons>
    ),
  })

  useEffect(() => {
    setOptions({
      title: chat?.listing?.title,
    })
  }, [chat])

  return (
    <Container>
      <Query query={CHAT_QUERY} variables={{chatId}}>
        {({props, error, retry}) => (
          <Chat
            chat={props && props.node}
            error={error}
            retry={retry}
            loading={!props && !error}
          />
        )}
      </Query>
    </Container>
  )
}

export default ChatScreen
