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
import User from '../components/User'

const ME_QUERY = graphql`
  query MeScreenQuery {
    viewer {
      ...User_user
    }
  }
`

const MeScreen = () => {
  const {setOptions} = useNavigation()
  setOptions({
    headerRight: () => (
      <NavigationButtons>
        <NavigationButton type="drawer" />
      </NavigationButtons>
    ),
  })
  return (
    <Container>
      <Query query={ME_QUERY}>
        {({error, props, retry}) => {
          const loading = !error && !props
          return (
            <>
              <LoadingContainer visible={loading} direction="cross">
                <ActivityIndicator />
              </LoadingContainer>
              {!loading && props && props.viewer && (
                <User user={props.viewer} retry={retry} />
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
`

export default MeScreen
