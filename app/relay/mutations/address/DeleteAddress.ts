import {graphql} from 'react-relay'

const mutation = graphql`
  mutation DeleteAddressMutation($addressId: ID!) {
    deleteAddress(input: {addressId: $addressId}) {
      deletedAddressId
    }
  }
`
