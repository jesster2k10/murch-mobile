import React from 'react'
import {View, Text} from 'react-native'
import {createFragmentContainer, graphql} from 'react-relay'

interface OfferProps {
  offer: Offer_offer
  retry?: any
}

const Offer = ({offer}: OfferProps) => {
  return (
    <View>
      <Text>{offer.id}</Text>
    </View>
  )
}

export default createFragmentContainer(Offer, {
  offer: graphql`
    fragment Offer_offer on Offer {
      id
    }
  `,
})
