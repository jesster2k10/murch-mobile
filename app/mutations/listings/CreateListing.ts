import {graphql} from 'react-relay'
import {mutate, useMutationCommit} from 'store/mutations'
import {
  CreateListingMutationVariables,
  CreateListingMutationResponse,
} from 'generated/CreateListingMutation.graphql'

const mutation = graphql`
  mutation CreateListingMutation(
    $title: String!
    $description: String!
    $price: Int!
    $compareAtPrice: Int
    $inventory: Int!
    $grams: Int
    $minimumOffer: Int
    $acceptsOffers: Boolean
    $tags: [String!]
    $categoryId: ID!
    $variants: [CreateListingVariantInput!]
    $options: [CreateListingOptionInput!]
    $shippingPolicy: CreateListingShippingPolicyInput!
    $shippingRates: [CreateListingShippingRateInput!]!
    $media: [CreateListingMediaInput!]!
    $acceptsPickup: Boolean
    $pickupFee: Int
  ) {
    createListing(
      input: {
        title: $title
        description: $description
        price: $price
        compareAtPrice: $compareAtPrice
        inventory: $inventory
        grams: $grams
        minimumOffer: $minimumOffer
        tags: $tags
        categoryId: $categoryId
        variants: $variants
        options: $options
        shippingPolicy: $shippingPolicy
        shippingRates: $shippingRates
        media: $media
        acceptsOffers: $acceptsOffers
        acceptsPickup: $acceptsPickup
        pickupFee: $pickupFee
      }
    ) {
      listing {
        id
        ...DetailListing_listing
      }

      errors {
        fullMessages
      }
    }
  }
`

function commit(variables: CreateListingMutationVariables) {
  return mutate({
    variables,
    mutation,
  })
}

function useCommit() {
  return useMutationCommit<
    CreateListingMutationVariables,
    CreateListingMutationResponse
  >(variables => commit(variables))
}

export default {commit, useCommit}
