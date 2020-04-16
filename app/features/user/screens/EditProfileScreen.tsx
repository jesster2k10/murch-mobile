import React from 'react'
import {useNavigation} from '@react-navigation/native'
import {ScrollView, ActivityIndicator} from 'react-native'
import {
  NavigationButtons,
  NavigationButton,
  Container,
  Query,
  ErrorState,
} from 'components'
import {graphql} from 'react-relay'
import styled from 'styled-components/native'
import EditProfile from '../components/EditProfile'

const VIEWER_QUERY = graphql`
  query EditProfileScreenQuery {
    viewer {
      ...EditProfile_viewer
    }
  }
`

const EditProfileScreen = () => {
  const {setOptions} = useNavigation()
  setOptions({
    headerLeft: () => (
      <NavigationButtons>
        <NavigationButton type="back" />
      </NavigationButtons>
    ),
  })

  return (
    <Container>
      <ScrollView>
        <Query query={VIEWER_QUERY}>
          {({props, loading, error, retry}) => {
            if (props && props.viewer) {
              return <EditProfile viewer={props.viewer} />
            } else if (!props && error) {
              return <ErrorState message={error?.message} retry={retry} />
            }

            return (
              <LoadingContainer>
                <ActivityIndicator />
              </LoadingContainer>
            )
          }}
        </Query>
      </ScrollView>
    </Container>
  )
}

const LoadingContainer = styled(Container)`
  justify-content: center;
  align-items: center;
`

export default EditProfileScreen
