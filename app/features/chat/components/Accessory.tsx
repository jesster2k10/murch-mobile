import React from 'react'
import {Button} from 'components'
import styled from 'styled-components/native'
import {graphql, createFragmentContainer} from 'react-relay'
import {Accessory_listing} from 'generated/Accessory_listing.graphql'
import {ListingActions} from 'navigation/actions'

interface AccessoryProps {
  listing?: Accessory_listing
}

const Accessory = ({listing}: AccessoryProps) => {
  return (
    <Container>
      <Button
        block
        disabled={listing?.soldOut}
        onPress={() => ListingActions.goToPurchase(listing)}>
        {listing?.soldOut ? 'Sold Out' : 'Purchase'}
      </Button>
      {listing?.acceptsOffers && !listing?.soldOut && (
        <OfferButton
          block
          onPress={() => ListingActions.goToCreateOffer(listing)}>
          Offer
        </OfferButton>
      )}
    </Container>
  )
}

const Container = styled.View`
  flex-direction: row;
  width: 100%;
  margin-bottom: 0px;
`

const OfferButton = styled(Button)`
  margin-left: 5px;
`

export default createFragmentContainer(Accessory, {
  listing: graphql`
    fragment Accessory_listing on Listing {
      id
      soldOut
      acceptsOffers
    }
  `,
})
