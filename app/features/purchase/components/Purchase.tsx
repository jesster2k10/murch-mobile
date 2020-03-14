import React, {useState} from 'react'
import {createFragmentContainer, graphql} from 'react-relay'
import {Purchase_listing} from 'generated/Purchase_listing.graphql'
import isEmpty from 'lodash/isEmpty'
import Variants from './Variants'
import PurchaseOptions from './PurchaseOptions'

interface PurchaseProps {
  listing: Purchase_listing
}

const Purchase = ({listing}: PurchaseProps) => {
  const [chosenVariant, setChosenVariant] = useState(listing.defaultVariant)

  if (listing.hasVariants) {
    return <Variants listing={listing} />
  }

  return <PurchaseOptions listing={listing} />
}

export default createFragmentContainer(Purchase, {
  listing: graphql`
    fragment Purchase_listing on Listing {
      id
      title
      price
      currency
      hasVariants
      defaultVariant {
        id
        title
        inventory
        price
        compareAtPrice
        option1
        option2
        option3
      }
      variants {
        id
        title
        inventory
        price
        compareAtPrice
        option1
        option2
        option3
        ...ListingRow_variant
      }
      options {
        id
        name
        values
        position
      }
      ...ListingRow_listing
    }
  `,
})
