import React, {useEffect} from 'react'
import {Container, Query} from 'components'
import {graphql} from 'react-relay'
import {useRoute, useNavigation} from '@react-navigation/native'
import ShopListings from '../components/ShopListings'

const SHOP_LISTINGS_QUERY = graphql`
  query ShopListingsScreenQuery($shopId: ID!) {
    shop: node(id: $shopId) {
      ... on Shop {
        ...ShopListings_shop
      }
    }
  }
`

const ShopListingsScreen = () => {
  const {params: {shop = {}, shopId = ''} = {}} = useRoute<any>()
  const {setOptions} = useNavigation()

  useEffect(() => {
    setOptions({
      title: shop
        ? `Other items by ${shop?.user?.name || shop?.user?.username}`
        : 'Other items',
    })
  }, [shop])

  return (
    <Container>
      <Query query={SHOP_LISTINGS_QUERY} variables={{shopId}}>
        {({props, error, retry}) => (
          <ShopListings
            shop={props && props.shop}
            loading={!props && !error}
            error={error}
            retry={retry}
          />
        )}
      </Query>
    </Container>
  )
}

export default ShopListingsScreen
