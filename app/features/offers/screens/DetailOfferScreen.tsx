import React from 'react'
import {Container, Query} from 'components'
import {graphql} from 'react-relay'
import {useRoute} from '@react-navigation/native'
import Offer from '../components/Offer'

const DETAIL_OFFER_QUERY = graphql`
  query DetailOfferScreenQuery($offerId: ID!) {
    offer: node(id: $offerId) {
      ... on Offer {
        ...Offer_offer
      }
    }
  }
`

const DetailOfferScreen = () => {
  const {params: {offerId = undefined} = {}} = useRoute<any>()

  return (
    <Container>
      <Query query={DETAIL_OFFER_QUERY} variables={{offerId}}>
        {({props, retry}) => {
          if (props && props.offer) {
            return <Offer offer={props.offer} retry={retry} />
          } else {
            return null
          }
        }}
      </Query>
    </Container>
  )
}

export default DetailOfferScreen
