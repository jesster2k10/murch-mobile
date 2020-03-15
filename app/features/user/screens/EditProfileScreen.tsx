import React from 'react'
import {useNavigation} from '@react-navigation/native'
import {ScrollView} from 'react-native'
import {
  NavigationButtons,
  NavigationButton,
  Container,
  Query,
  ErrorState,
} from 'components'
import {graphql} from 'react-relay'
import EditProfileLoading from '../components/EditProfileLoading'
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
        <NavigationButton type="close" />
      </NavigationButtons>
    ),
  })

  return (
    <Container>
      <ScrollView>
        <Query query={VIEWER_QUERY}>
          {({props, error, retry}) => {
            if (!props && !error) {
              return <EditProfileLoading />
            }

            if (props && props.viewer) {
              return <EditProfile viewer={props.viewer} />
            }

            return <ErrorState message={error?.message} retry={retry} />
          }}
        </Query>
      </ScrollView>
    </Container>
  )
}

export default EditProfileScreen
