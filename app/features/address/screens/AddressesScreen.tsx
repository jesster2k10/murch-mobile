import React from 'react'
import {Text} from 'react-native'
import {useNavigation} from '@react-navigation/native'
import {NavigationButtons, NavigationButton, Container, Query} from 'components'
import {graphql} from 'react-relay'
import AddressList from '../components/AddressList'

const ADDRESS_QUERY = graphql`
  query AddressesScreenQuery {
    viewer {
      ...AddressList_viewer
    }
  }
`

const AddressesScreen = () => {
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
      <Query query={ADDRESS_QUERY}>
        {({props, error, loading, retry}) => (
          <AddressList
            viewer={props?.viewer}
            error={error}
            loading={loading}
            retry={retry}
          />
        )}
      </Query>
    </Container>
  )
}

export default AddressesScreen
