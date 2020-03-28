import React from 'react'
import {View, Text} from 'react-native'
import {createFragmentContainer, graphql} from 'react-relay'
import {OfferListItem_offer} from 'generated/OfferListItem_offer.graphql'

interface OfferListItemProps {
  offer: OfferListItem_offer
}

const OfferListItem = ({offer}: OfferListItemProps) => {
  return (
    <View>
      <Text>Offer Item</Text>
      <Text>{offer.id}</Text>
    </View>
  )
}

export default createFragmentContainer(OfferListItem, {
  offer: graphql`
    fragment OfferListItem_offer on Offer {
      id
    }
  `,
})
