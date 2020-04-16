import React from 'react'
import {useNavigation, useRoute} from '@react-navigation/native'
import {NavigationButtons, NavigationButton, Container, Query} from 'components'
import {graphql} from 'react-relay'
import {routes} from 'navigation/routes'
import AddressPickerList from '../components/AddressPickerList'

const ADDRESS_QUERY = graphql`
  query AddressPickerScreenQuery {
    viewer {
      ...AddressPickerList_viewer
    }
  }
`

const AddressesScreen = () => {
  const {setOptions} = useNavigation()
  // TODO: change default destination
  const {
    params: {destination = 'checkout'},
  } = useRoute<any>()
  setOptions({
    title: 'Addresses',
    headerLeft: () => (
      <NavigationButtons>
        <NavigationButton type="close" />
      </NavigationButtons>
    ),
    headerRight: () => (
      <NavigationButtons position="right">
        <NavigationButton type="add" route={routes.modals.createAddress} />
      </NavigationButtons>
    ),
  })

  return (
    <Container>
      <Query query={ADDRESS_QUERY}>
        {({props, error, loading, retry}) => (
          <AddressPickerList
            viewer={props?.viewer}
            error={error}
            loading={loading}
            retry={retry}
            destination={destination}
          />
        )}
      </Query>
    </Container>
  )
}

export default AddressesScreen
