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

interface ListingRowProps {
  listing?: ListingRow_listing
  display?: 'regular' | 'small'
}

const ListingRow = ({listing, display = 'regular'}: ListingRowProps) => {
  if (!listing) return null
  const {thumbnails = [], soldOut, inventory} = listing
  const [image] = thumbnails
  const lowInventory = !soldOut && inventory < 3

  return (
    <TouchableOpacity onPress={() => ListingActions.goToListing(listing)}>
      <Container>
        <Thumbnail itemDisplay={display} source={{uri: image?.url}} />
        <Details>
          <VStack>
            <Title>{listing.title}</Title>
          </VStack>
          <PriceContainer>
            <Price>{formatMoney(listing.price, listing.currency)}</Price>
            {listing.compareAtPrice ? (
              <CompareAtPrice>{listing.compareAtPrice}</CompareAtPrice>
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
})
