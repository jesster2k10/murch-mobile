import React from 'react'
import {graphql, createFragmentContainer} from 'react-relay'
import {CheckoutCart_cart} from 'generated/CheckoutCart_cart.graphql'
import {Section, ListingRow, Small} from 'components'
import styled from 'styled-components/native'

interface CheckoutCartProps {
  cart: CheckoutCart_cart
}

const CheckoutCart = ({cart}: CheckoutCartProps) => {
  const {lineItems} = cart
  const itemCount = lineItems?.length || 1

  return (
    <>
      <Banner>
        <BannerText>
          {itemCount} item{itemCount > 1 ? 's' : ''} from <ShopName>{cart.shop.username}</ShopName>
        </BannerText>
      </Banner>
      <Section title="Shopping Bag">
        {lineItems?.map(item => (
          <ListingRow key={item.id} lineItem={item} variant={null} listing={null} />
        ))}
      </Section>
    </>
  )
}

const Banner = styled.View`
  padding-top: 8px;
  padding-bottom: 8px;
  ${({theme}) => theme.borderBottom};
`


const BannerText = styled(Small)`
  text-align: center;
`

const ShopName = styled(BannerText)`
  font-family: ${({theme}) => theme.fonts.medium}
`

export default createFragmentContainer(CheckoutCart, {
  cart: graphql`
    fragment CheckoutCart_cart on Cart {
      id
      lineItems {
        id
        ...ListingRow_lineItem
      }
      shop {
        name
        username
      }
    }
  `,
})
