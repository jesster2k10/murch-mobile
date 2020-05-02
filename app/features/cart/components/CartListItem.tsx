import React from 'react'
import {TouchableOpacity} from 'react-native'
import {graphql, createFragmentContainer} from 'react-relay'
import styled from 'styled-components/native'
import {Caption, Bold, Avatar, Button, ListingRow} from 'components'
import {rfs} from 'utils/rfs'
import {UserActions, CheckoutActions} from 'navigation/actions'
import isEmpty from 'lodash/isEmpty'
import {formatMoney} from 'utils/money'
import {CartListItem_cart} from 'generated/CartListItem_cart.graphql'

interface CartListItemProps {
  cart?: CartListItem_cart
}

const CartListItem = ({cart}: CartListItemProps) => {
  if (!cart) return null
  if (isEmpty(cart.lineItems)) return null

  return (
    <Cart>
      <Header>
        <TouchableOpacity onPress={() => UserActions.pushToUser(cart.user)}>
          <Shop>
            <Avatar size={35} user={cart.user} />
            <TitleContainer>
              <Username>{cart.user.name || cart.user.username}</Username>
              <Items>{`${cart.totalItems} item(s)`}</Items>
            </TitleContainer>
          </Shop>
        </TouchableOpacity>
        <Total>
          <Price>
            {cart.totalPrice < 1
              ? 'FREE'
              : formatMoney(cart.totalPrice, cart.currency)}
          </Price>
          <Shipping>+ Shipping</Shipping>
        </Total>
      </Header>
      <Body>
        {cart?.lineItems?.map((lineItem) => (
          <ListingRow lineItem={lineItem} variant={null} listing={null} />
        ))}
      </Body>
      <Footer>
        <Button
          size="small"
          theme="monochrome-bordered"
          onPress={() => CheckoutActions.goToCheckout(cart)}>
          Checkout
        </Button>
      </Footer>
    </Cart>
  )
}

const Cart = styled.View`
  padding: 10px;
`

const Header = styled.View`
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
`

const Shop = styled.View`
  flex-direction: row;
  align-items: center;
  justify-content: center;
`

const TitleContainer = styled.View`
  margin-left: 10px;
  justify-content: space-between;
`

const Username = styled(Bold)`
  font-family: ${({theme}) => theme.fonts.medium};
  font-size: ${rfs(11)}px;
  margin-bottom: 5px;
`

const Items = styled(Caption)``
const Total = styled.View``
const Price = styled(Username)`
  font-size: ${rfs(12.5)}px;
  text-align: right;
`
const Shipping = styled(Items)`
  text-align: right;
`

const Body = styled.View`
  padding: 5px 0;
  margin-left: -10px;
  margin-right: -10px;
`

const Footer = styled.View`
  padding: 10px;
`

export default createFragmentContainer(CartListItem, {
  cart: graphql`
    fragment CartListItem_cart on Cart {
      id
      currency
      totalPrice
      totalItems
      user {
        id
        name
        username
        ...Avatar_user
      }
      lineItems {
        ...ListingRow_lineItem
      }
    }
  `,
})
