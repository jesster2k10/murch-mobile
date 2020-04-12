import React from 'react'
import {graphql, createFragmentContainer} from 'react-relay'
import {Checkout_cart} from 'generated/Checkout_cart.graphql'
import {Checkout_viewer} from 'generated/Checkout_viewer.graphql'
import CheckoutCart from './CheckoutCart'
import CheckoutAddress from './CheckoutAddress'

interface CheckoutProps {
  cart?: Checkout_cart
  viewer?: Checkout_viewer
  retry?: any
}

const Checkout = ({cart, viewer}: CheckoutProps) => {
  if (!cart || !viewer) return null

  return (
    <>
      <CheckoutCart cart={cart} />
      <CheckoutAddress viewer={viewer} />
    </>
  )
}

export default createFragmentContainer(Checkout, {
  cart: graphql`
    fragment Checkout_cart on Cart {
      ...CheckoutCart_cart
    }
  `,
  viewer: graphql`
    fragment Checkout_viewer on User {
      ...CheckoutAddress_viewer
    }
  `,
})
