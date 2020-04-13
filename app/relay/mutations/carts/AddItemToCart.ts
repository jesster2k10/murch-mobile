import {graphql} from 'react-relay'
import {mutate} from '../helper'
import {
  AddItemToCartMutationVariables,
  AddItemToCartMutationResponse,
} from 'generated/AddItemToCartMutation.graphql'
import {Purchase_listing} from 'generated/Purchase_listing.graphql'
import {ShippingRate_rate} from 'generated/ShippingRate_rate.graphql'
import {useCallback} from 'react'
import ProgressHUD from '@jesster2k10/rn-progress-hud'
import isEmpty from 'lodash/isEmpty'
import {goBack} from 'navigation/service'
import CreateCart from './CreateCart'

type Variant = Purchase_listing['variants'][0]
type ShippingRate = ShippingRate_rate

const mutation = graphql`
  mutation AddItemToCartMutation(
    $cartId: ID!
    $variantId: ID!
    $quantity: Int!
    $shippingRateId: ID
  ) {
    addItemToCart(
      input: {
        variantId: $variantId
        cartId: $cartId
        quantity: $quantity
        shippingRateId: $shippingRateId
      }
    ) {
      cartEdge {
        node {
          ...CartListItem_cart
        }
      }

      errors {
        messages
        fullMessages
        description
      }
    }
  }
`

const commit = (variables: AddItemToCartMutationVariables) => {
  return mutate<AddItemToCartMutationResponse>({
    mutation,
    variables,
  })
}

function useCommit() {
  const handleError = (message?: string) => {
    ProgressHUD.show(message || 'Failed to add item to cart', 'error')
  }

  return useCallback(
    async (variant: Variant | null, rate: ShippingRate, quantity = 1) => {
      ProgressHUD.show()
      if (!variant) {
        return handleError()
      }
      try {
        const {createCart} = await CreateCart.commit({
          shopId: variant.listing.shop.id,
        })
        const cartId = createCart?.cartEdge?.node?.id
        if (!cartId) {
          return handleError()
        }

        const {addItemToCart} = await commit({
          cartId,
          variantId: variant.id,
          shippingRateId: rate?.id,
          quantity,
        })

        if (isEmpty(addItemToCart)) {
          handleError()
        } else if (!isEmpty(addItemToCart?.errors)) {
          handleError(addItemToCart?.errors?.description)
        } else {
          ProgressHUD.show('Added item to cart', 'success')
          goBack()
        }
      } catch (error) {
        handleError(error?.message)
      }
    },
    [],
  )
}

export default {useCommit}
