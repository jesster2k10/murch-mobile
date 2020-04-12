import React, {useEffect} from 'react'
import {
  NavigationButton,
  Container,
  NavigationButtons,
  Query,
  ErrorState,
} from 'components'
import {ActivityIndicator} from 'react-native'
import {useNavigation, useRoute} from '@react-navigation/native'
import {graphql} from 'react-relay'
import styled from 'styled-components/native'
import Checkout from '../components/Checkout'

const CHECKOUT_QUERY = graphql`
  query CheckoutScreenQuery($cartId: ID!) {
    checkoutCart: node(id: $cartId) {
      ... on Cart {
        ...Checkout_cart
      }
    }

    viewer {
      ...Checkout_viewer
    }
  }
`

const CheckoutScreen = () => {
  const {params: {cartId = ''} = {}} = useRoute<any>()
  const {setOptions} = useNavigation()
  useEffect(() => {
    setOptions({
      headerLeft: () => (
        <NavigationButtons>
          <NavigationButton type="close" />
        </NavigationButtons>
      ),
      gestureEnabled: false,
    })
  }, [])

  return (
    <Container>
      <Query
        query={CHECKOUT_QUERY}
        variables={{cartId}}
        fetchPolicy="store-and-network">
        {({props, error, retry}) => {
          if (props && !error) {
            return (
              <Checkout
                cart={props.checkoutCart}
                viewer={props.viewer}
                retry={retry}
              />
            )
          } else if (!props && error) {
            return <ErrorState retry={retry} message={error.message} />
          }

          return (
            <LoadingContainer>
              <ActivityIndicator />
            </LoadingContainer>
          )
        }}
      </Query>
    </Container>
  )
}

const LoadingContainer = styled.View`
  flex: 1;
  justify-content: center;
  align-items: center;
`

export default CheckoutScreen
