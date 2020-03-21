import {graphql} from 'react-relay'
import {
  UpdateVariantMutationVariables,
  UpdateVariantMutationResponse,
} from 'generated/UpdateVariantMutation.graphql'
import {mutate, useMutationCommit} from 'store/mutations'

const mutation = graphql`
  mutation UpdateVariantMutation(
    $variantId: ID!
    $title: String
    $option1: String
    $option2: String
    $option3: String
    $price: Int
    $compareAtPrice: Int
    $grams: Int
    $inventory: Int
  ) {
    updateVariant(
      input: {
        variantId: $variantId
        title: $title
        option1: $option1
        option2: $option2
        option3: $option3
        price: $price
        compareAtPrice: $compareAtPrice
        grams: $grams
        inventory: $inventory
      }
    ) {
      variant {
        ...EditVariant_variant
      }
      listing {
        ...DetailListing_listing
      }
      errors {
        fullMessages
      }
    }
  }
`

function commit(variables: UpdateVariantMutationVariables) {
  return mutate<UpdateVariantMutationResponse>({
    variables,
    mutation,
  })
}

function useCommit() {
  return useMutationCommit<
    UpdateVariantMutationVariables,
    UpdateVariantMutationResponse
  >(variables => commit(variables))
}

export default {commit, useCommit}
