import React from 'react'
import {graphql, createFragmentContainer} from 'react-relay'
import {CheckoutAddress_viewer} from 'generated/CheckoutAddress_viewer.graphql'
import {Section, TextRow} from 'components'
import { PickerActions } from 'navigation/actions'

interface CheckoutAddressProps {
  viewer: CheckoutAddress_viewer
}

const CheckoutAddress = ({viewer}: CheckoutAddressProps) => {
  const addresses = viewer.addresses?.nodes || []
  return (
    <Section title="Delivery Address">
      <TextRow title="Select an Address" onPress={() => PickerActions.openAddressPicker('checkout')} />
    </Section>
  )
}

export default createFragmentContainer(CheckoutAddress, {
  viewer: graphql`
    fragment CheckoutAddress_viewer on User {
      addresses(first: 1000) {
        nodes {
          id
          ...AddressRow_address
        }
      }
    }
  `,
})
