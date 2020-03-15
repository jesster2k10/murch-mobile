import {graphql} from 'react-relay'
import {
  CreateCartMutationVariables,
  CreateCartMutationResponse,
} from 'generated/CreateCartMutation.graphql'
import {mutate} from 'store/mutations'

const mutation = graphql`
  mutation CreateCartMutation($shopId: ID!) {
    createCart(input: {shopId: $shopId}) {
      cartEdge {
        node {
          id
          ...CartListItem_cart
        }
      }
    }
  }
`

function commit(variables: CreateCartMutationVariables) {
  return mutate<CreateCartMutationResponse>({
    variables,
    mutation,
    configs: [
      {
        type: 'RANGE_ADD',
        connectionInfo: [{key: 'CartList_carts', rangeBehavior: 'prepend'}],
        edgeName: 'cartEdge',
      },
    ],
  })
}

export default {commit}
