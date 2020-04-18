import React from 'react'
import {ActivityIndicator} from 'react-native'
import {graphql} from 'react-relay'
import {
  Query,
  Fade,
  Container,
  NavigationButtons,
  NavigationButton,
} from 'components'
import styled from 'styled-components/native'
import {useNavigation} from '@react-navigation/native'
import routes from 'navigation/routes'
import User from '../components/User'

const ME_QUERY = graphql`
  query MeScreenQuery {
    user: viewer {
      ...User_user
    }

    viewer {
      ...User_viewer
    }
  }
`

const MeScreen = () => {
  const {setOptions} = useNavigation()
  setOptions({
    headerRight: () => (
      <NavigationButtons>
        <NavigationButton icon="settings" route={routes.main.settings} />
      </NavigationButtons>
    ),
  })

  return (
    <Container>
      <Query query={ME_QUERY} fetchPolicy="store-and-network">
        {({error, props, retry}) => {
          const loading = !error && !props
          return (
            <>
              <LoadingContainer visible={loading} direction="cross">
                <ActivityIndicator />
              </LoadingContainer>
              {!loading && props && props.user && (
                <User viewer={props.viewer} user={props.user} retry={retry} />
              )}
            </>
          )
        }}
      </Query>
    </Container>
  )
}

const LoadingContainer = styled(Fade)`
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  justify-content: center;
  align-items: center;
  background-color: ${({theme}) => theme.background};
`

export default MeScreen
