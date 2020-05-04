import React from 'react'
import {graphql, createFragmentContainer} from 'react-relay'
import {Section, ListingRow, Small, TextRow} from 'components'
import styled, {useTheme} from 'styled-components/native'
import {CheckoutCart_cart} from 'generated/CheckoutCart_cart.graphql'

interface CheckoutCartProps {
  cart: CheckoutCart_cart
}

const CheckoutCart = ({cart}: CheckoutCartProps) => {
  const {lineItems} = cart
  const {fonts} = useTheme()
  const itemCount = lineItems?.length || 1

  return (
    <>
      <Banner>
        <BannerText>
          {itemCount} item{itemCount > 1 ? 's' : ''} from{' '}
          <ShopName>{cart.shop.username}</ShopName>
        </BannerText>
      </Banner>
      <Section title="Shopping Bag">
        {lineItems?.map((item) => (
          <ListingRow
            key={item.id}
            lineItem={item}
            variant={null}
            listing={null}
            touchable={false}
          />
        ))}
      </Section>
      <TextRow
        title="Total Price"
        message={cart.totalPrice.formatted}
        messageStyle={fonts.bold}
        display="inline"
      />
      <TextRow
        title="+ Shipping"
        message={cart.shippingCost.formatted}
        messageStyle={fonts.bold}
        display="inline"
      />
      <TextRow
        title="Subtotal"
        message={cart.subtotal.formatted}
        messageStyle={fonts.bold}
        display="inline"
      />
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
  font-family: ${({theme}) => theme.fonts.medium};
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
      totalPrice {
        cents
        formatted
      }
      totalItems
      shippingCost {
        cents
        formatted
      }
      subtotal {
        cents
        formatted
      }
      currency
    }
  `,
})
