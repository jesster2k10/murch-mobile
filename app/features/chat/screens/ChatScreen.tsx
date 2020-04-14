import React, {useEffect} from 'react'
import {graphql} from 'react-relay'
import {ActivityIndicator} from 'react-native'
import {useRoute, useNavigation} from '@react-navigation/native'
import {Query, Container, NavigationButtons, NavigationButton, ErrorState} from 'components'
import {ReadChatMessagesMutation} from 'mutations'
import styled from 'styled-components/native'
import Chat from '../components/Chat'

const CHAT_QUERY = graphql`
  query ChatScreenQuery($chatId: ID!) {
    node(id: $chatId) {
      ... on Chat {
        ...Chat_chat
      }
    }

    viewer {
      ...Chat_viewer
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

  useEffect(() => {
    ReadChatMessagesMutation.commit({
      chatId,
    }).catch(() => {})
  }, [])

  return (
    <Container>
      <Query query={CHAT_QUERY} variables={{chatId}}>
        {({props, error, retry}) => {
          if (props && props.node && props.viewer) {
            return (
              <Chat
                chat={props.node}
                retry={retry}
                viewer={props.viewer}
              />
            )
          } else if (!props && error) {
            return <ErrorState message={error.message} retry={retry} />
          } else {
            return (
              <SafeArea>
                <NavigationButtons>
                  <NavigationButton type="back" />
                </NavigationButtons>
                <LoadingContainer>
                <ActivityIndicator />
                </LoadingContainer>
              </SafeArea>
            )
          }
        }}
      </Query>
    </Container>
  )
}

const SafeArea = styled.SafeAreaView`
  flex: 1;
`

const LoadingContainer = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center
`

export default ChatScreen
