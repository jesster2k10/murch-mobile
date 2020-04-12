import {AddressRow_address} from 'generated/AddressRow_address.graphql'

export interface CheckoutFormValues {
  addressId?: string
  address?: AddressRow_address | null
  addressAttributes?: {}
  cartId?: string
  couponId?: string
}

export const initialValues: CheckoutFormValues = {}
