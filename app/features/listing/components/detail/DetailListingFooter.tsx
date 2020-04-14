import React from 'react'
import styled from 'styled-components/native'
import {ifIphoneX} from 'react-native-iphone-x-helper'
import {DetailListingFooter_listing} from 'generated/DetailListingFooter_listing.graphql'
import {Button} from 'components'
import {ListingActions} from 'navigation/actions'
import {graphql, createFragmentContainer} from 'react-relay'

interface DetailListingFooterProps {
  listing: DetailListingFooter_listing
  viewerId?: string
}

const DetailListingFooter = ({listing, viewerId}: DetailListingFooterProps) => {
  const isOwner = viewerId === listing.user.id
  return (
    <Footer>
      {isOwner ? (
        <Button
          theme="monochrome-bordered"
          size="small"
          block
          onPress={() => ListingActions.goToEdit(listing)}>
          Edit Listing
        </Button>
      ) : (
        <>
          <Button
            theme="monochrome-bordered"
            block
            size="small"
            disabled={listing.soldOut}
            onPress={() => ListingActions.goToPurchase(listing)}>
            {listing.soldOut ? 'Sold Out' : 'Purchase'}
          </Button>
          {listing.acceptsOffers && !listing.soldOut && (
            <OfferButton
              size="small"
              buttonTheme="monochrome-bordered"
              onPress={() => ListingActions.goToCreateOffer(listing)}>
              Offer
            </OfferButton>
          )}
        </>
      )}
    </Footer>
  )
}

const Footer = styled.View`
  ${({theme}) => theme.borderTop};
  margin-top: 10px;
  padding-left: 15px;
  padding-right: 15px;
  padding-top: 15px;
  flex-direction: row;
  background-color: ${({theme}) => theme.background};
  align-items: center;
  position: absolute;
  bottom: 0;
  left: 0;
  right: 0;
  padding-bottom: ${ifIphoneX(24, 15)};
`

const OfferButton = styled(Button)`
  margin-left: 5px;
  padding-left: 30px;
  padding-right: 30px;
`

export default createFragmentContainer(DetailListingFooter, {
  listing: graphql`
    fragment DetailListingFooter_listing on Listing {
      user {
        id
      }
      soldOut
      acceptsOffers
    }
  `,
})
