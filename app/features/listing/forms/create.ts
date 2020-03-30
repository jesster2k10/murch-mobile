import {
  CreateListingMutationVariables,
  CreateListingShippingRateInput,
} from 'generated/CreateListingMutation.graphql'

export type CreateListingForm = Omit<
  CreateListingMutationVariables,
  'shippingRates'
> & {
  mediaUri: Record<number, string>[]
  shippingRates: (CreateListingShippingRateInput & {
    rateType: 'free-shipping' | 'fixed-price'
  })[]
}

export const initialValues: CreateListingForm = {
  title: '',
  description: '',
  acceptsOffers: true,
  categoryIds: [],
  tags: [],
  variants: [],
  media: [],
  mediaUri: [],
  // @ts-ignore
  shippingPolicy: {},
  shippingRates: [],
  options: [],
  inventory: '1',
  acceptsPickup: false,
}
