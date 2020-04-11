import {graphql} from 'react-relay'

const mutation = graphql`
  mutation UpdateAddressMutation(
    $addressId: ID!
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
    updateAddress(
      input: {
        addressId: $addressId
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
      address {
        ...AddressRow_address
      }

      errors {
        fullMessages
        messages
      }
    }
  }
`
