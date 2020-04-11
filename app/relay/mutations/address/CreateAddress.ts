import {graphql} from 'react-relay'
import {
  CreateAddressMutationVariables,
  CreateAddressMutationResponse,
} from 'generated/CreateAddressMutation.graphql'
import {mutate, useMutationCommit} from '../helper'

type Variables = Omit<CreateAddressMutationVariables, 'countryCode'> & {
  country: {code: string}
}

const mutation = graphql`
  mutation CreateAddressMutation(
    $line1: String!
    $line2: String!
    $firstName: String
    $lastName: String
    $city: String!
    $countryCode: IsoCountryCode!
    $company: String
    $state: String!
    $postalCode: String!
  ) {
    createAddress(
      input: {
        line1: $line1
        line2: $line2
        firstName: $firstName
        lastName: $lastName
        company: $company
        state: $state
        postalCode: $postalCode
        countryCode: $countryCode
        city: $city
      }
    ) {
      addressEdge {
        node {
          ...AddressRow_address
        }
      }

      errors {
        fullMessages
        messages
      }
    }
  }
`

function commit({country, ...variables}: Variables) {
  return mutate({
    mutation,
    variables: {
      ...variables,
      countryCode: country.code,
    },
    configs: [
      {
        type: 'RANGE_ADD',
        parentId: null,
        connectionInfo: [
          {
            key: 'AddressList_addresses',
            rangeBehavior: 'append',
          },
        ],
        edgeName: 'addressEdge',
      },
    ] as any[],
  })
}

const useCommit = () => {
  return useMutationCommit<Variables, CreateAddressMutationResponse>(vars =>
    commit(vars),
  )
}

export default {commit, useCommit}
