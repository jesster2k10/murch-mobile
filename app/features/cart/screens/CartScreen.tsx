import React from 'react'
import {graphql} from 'react-relay'
import {useNavigation} from '@react-navigation/native'
import {Container, Query, NavigationButtons, NavigationButton} from 'components'
import CartList from '../components/CartList'

const CARTS_QUERY = graphql`
  query CartScreenQuery {
    viewer {
      ...CartList_viewer
    }
  }
`

const CartScreen = () => {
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
      <Query query={CARTS_QUERY} fetchPolicy="store-and-network">
        {({props, error, retry}) => (
          <CartList
            viewer={props && props.viewer}
            loading={!props && !error}
            error={error}
            retry={retry}
          />
        )}
      </Query>
    </Container>
  )
}

export default CartScreen
