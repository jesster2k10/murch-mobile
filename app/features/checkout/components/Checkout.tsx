import React from 'react'
import {graphql, createFragmentContainer} from 'react-relay'
import {Form} from 'components'
import {Formik} from 'formik'
import {Checkout_cart} from 'generated/Checkout_cart.graphql'
import {Checkout_viewer} from 'generated/Checkout_viewer.graphql'
import {initialValues} from '../form/schema'
import CheckoutCart from './CheckoutCart'
import CheckoutAddress from './CheckoutAddress'
import CheckoutPayment from './CheckoutPayment'

interface CheckoutProps {
  cart?: Checkout_cart
  viewer?: Checkout_viewer
  retry?: any
}

const Checkout = ({cart, viewer}: CheckoutProps) => {
  if (!cart || !viewer) return null

  return (
    <Formik onSubmit={console.log} initialValues={initialValues}>
      <Form>
        <Form.ConfirmHeader type="close" />
        <CheckoutCart cart={cart} />
        <CheckoutAddress viewer={viewer} />
        <CheckoutPayment />
      </Form>
    </Formik>
  )
}

export default createFragmentContainer(Checkout, {
  cart: graphql`
    fragment Checkout_cart on Cart {
      id
      ...CheckoutCart_cart
    }
  `,
  viewer: graphql`
    fragment Checkout_viewer on User {
      ...CheckoutAddress_viewer
    }
  `,
})
