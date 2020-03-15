/* eslint-disable react/jsx-one-expression-per-line */
import React from 'react'
import {View, Text, TouchableOpacity} from 'react-native'
import {createFragmentContainer, graphql} from 'react-relay'
import {ListingRow_listing} from 'generated/ListingRow_listing.graphql'
import Row from 'components/layout/Row'
import {Small} from 'components'
import styled, {css} from 'styled-components/native'
import {VStack} from 'components/layout'
import FastImage from 'react-native-fast-image'
import {rfs} from 'utils/rfs'
import {formatMoney} from 'utils/money'
import {ListingActions} from 'navigation/actions'
import {ListingRow_lineItem} from 'generated/ListingRow_lineItem.graphql'
import isEmpty from 'lodash/isEmpty'
import {ListingRow_variant} from 'generated/ListingRow_variant.graphql'

interface ListingRowProps {
  listing?: ListingRow_listing | null
  lineItem?: ListingRow_lineItem | null
  variant?: ListingRow_variant | null
  display?: 'regular' | 'small'
  touchable?: boolean
}

const ListingRow = ({
  listing,
  lineItem,
  display = 'regular',
  variant: itemVariant,
  touchable = true,
}: ListingRowProps) => {
  const isLineItem = !isEmpty(lineItem) && isEmpty(listing)
  const variant = lineItem?.variant || itemVariant
  const title = variant?.title || listing?.title
  const price = variant?.price || listing?.price
  const currency = listing?.currency || variant?.listing.currency
  const compareAtPrice = variant?.compareAtPrice || listing?.compareAtPrice
  const [thumbnail] = listing?.thumbnails || variant?.listing.thumbnails || []
  const onPress = () => {
    if (!touchable) return
    ListingActions.goToListing(listing || variant?.listing)
  }

  return (
    <TouchableOpacity onPress={onPress} activeOpacity={touchable ? 0.8 : 1}>
      <Container>
        <Thumbnail itemDisplay={display} source={{uri: thumbnail?.url}} />
        <Details>
          <VStack>
            <Title>{title}</Title>
          </VStack>
          <PriceContainer>
            {isLineItem ? (
              <>
                <Price>{formatMoney(price, currency)}</Price>
                <Quantity>(x{lineItem?.quantity})</Quantity>
              </>
            ) : (
              <Price>{formatMoney(price, currency)}</Price>
            )}
            {compareAtPrice ? (
              <CompareAtPrice>{compareAtPrice}</CompareAtPrice>
            ) : null}
          </PriceContainer>
        </Details>
      </Container>
    </TouchableOpacity>
  )
}

const Container = styled.View`
  flex-direction: row;
  ${({theme}) => theme.borderBottom};
  padding-bottom: 15px;
  margin-top: 15px;
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
`
const Details = styled.View`
  flex: 1;
  margin-left: 10px;
  flex-direction: column;
  justify-content: space-between;
`

const Title = styled(Small)``
const Inventory = styled(Small)``

const PriceContainer = styled.View`
  flex-direction: row;
  padding-top: 5px;
`

const Price = styled(Small)`
  font-family: ${({theme}) => theme.fonts.medium};
  font-size: ${rfs(11)};
`

const Quantity = styled(Price)`
  margin-left: 5px;
`

const CompareAtPrice = styled(Price)`
  font-size: ${rfs(10)};
`

const Thumbnail = styled<any>(FastImage)`
  ${({itemDisplay, theme}) =>
    itemDisplay === 'regular'
      ? css`
          width: ${theme.screenWidth * 0.16}px;
          height: ${theme.screenWidth * 0.16}px;
        `
      : css`
          width: ${theme.screenWidth * 0.1}px;
          height: ${theme.screenWidth * 0.1}px;
        `}
  border-radius: 5px;
`

export default createFragmentContainer(ListingRow, {
  listing: graphql`
    fragment ListingRow_listing on Listing {
      id
      title
      compareAtPrice
      price
      thumbnails: media(variant: small) {
        url
      }
      inventory
      soldOut
      currency
    }
  `,
  lineItem: graphql`
    fragment ListingRow_lineItem on LineItem {
      id
      quantity
      variant {
        id
        title
        price
        compareAtPrice
        listing {
          id
          thumbnails: media(variant: small) {
            url
          }
          currency
          inventory
          soldOut
        }
      }
    }
  `,
  variant: graphql`
    fragment ListingRow_variant on ListingVariant {
      price
      compareAtPrice
      inventory
      title
      listing {
        id
        currency
      }
    }
  `,
})
