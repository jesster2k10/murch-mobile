/* eslint-disable react/jsx-one-expression-per-line */
import React from 'react'
import {createFragmentContainer, graphql} from 'react-relay'
import {ListingRow_listing} from 'generated/ListingRow_listing.graphql'
import {ListingRow_variant} from 'generated/ListingRow_variant.graphql'
import {ListingRow_lineItem} from 'generated/ListingRow_lineItem.graphql'
import {Small} from 'components/typography'
import {VStack} from 'components/layout/Stack'
import {ListingActions} from 'navigation/actions'
import {Icon} from 'components/layout'
import isEmpty from 'lodash/isEmpty'
import FastImage from 'react-native-fast-image'
import styled, {css} from 'styled-components/native'

interface ListingRowProps {
  listing?: ListingRow_listing | null
  lineItem?: ListingRow_lineItem | null
  variant?: ListingRow_variant | null
  showOptions?: boolean
  showDisclosure?: boolean
  display?: 'regular' | 'small'
  touchable?: boolean
  onPress?: () => void
}

const ListingRow = ({
  listing,
  lineItem,
  display = 'regular',
  variant: itemVariant,
  touchable = true,
  showOptions,
  showDisclosure,
  onPress,
}: ListingRowProps) => {
  const isLineItem = !isEmpty(lineItem) && isEmpty(listing)
  const variant = lineItem?.variant || itemVariant
  const title = variant?.title || listing?.title
  const price = variant?.price || listing?.price
  const compareAtPrice = variant?.compareAtPrice || listing?.compareAtPrice
  const [thumbnail] = listing?.thumbnails || variant?.listing.thumbnails || []
  const handlePress = () => {
    if (!touchable) return
    if (onPress) {
      onPress()
    } else {
      ListingActions.goToListing(listing || variant?.listing)
    }
  }

  return (
    <Root onPress={handlePress} activeOpacity={touchable ? 0.8 : 1}>
      <Container>
        <Thumbnail itemDisplay={display} source={{uri: thumbnail?.url}} />
        <Details>
          <VStack>
            <Title>{title}</Title>
          </VStack>
          {showOptions && variant && variant.formattedOptions && (
            <Options>
              <Option>{variant.formattedOptions}</Option>
            </Options>
          )}
          <PriceContainer>
            {isLineItem ? (
              <>
                <Price>{price?.formatted}</Price>
                <Quantity>(x{lineItem?.quantity})</Quantity>
              </>
            ) : (
              <Price>{price?.formatted}</Price>
            )}
            {!compareAtPrice.free ? (
              <CompareAtPrice>{compareAtPrice.formatted}</CompareAtPrice>
            ) : null}
          </PriceContainer>
        </Details>
      </Container>
      {showDisclosure && (
        <DisclosureContainer>
          <Disclosure icon="chevron-right" type="feather" />
        </DisclosureContainer>
      )}
    </Root>
  )
}

const Root = styled.TouchableOpacity`
  flex-direction: row;
  align-items: center;
`

const Container = styled.View`
  flex-direction: row;
  flex: 1;
  ${({theme}) => theme.borderBottom};
  padding-bottom: 15px;
  margin-top: 15px;
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
  align-items: center;
  background-color: ${({theme}) => theme.background};
`

const DisclosureContainer = styled.View`
  margin-right: 10px;
`
const Disclosure = styled(Icon)`
  font-size: ${({theme}) => theme.rfs(16)}px;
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

const Price = styled(Small)<{strike?: boolean}>`
  font-family: ${({theme}) => theme.fonts.medium};
`

const Quantity = styled(Price)`
  margin-left: 5px;
`

const CompareAtPrice = styled(Price)`
  margin-left: 5px;
  text-decoration: line-through;
`

const Options = styled.View`
  margin-top: 5px;
`

const Option = styled(Small)``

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
      compareAtPrice {
        formatted
        cents
        free
      }
      price {
        formatted
        cents
        free
      }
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
        formattedOptions
        price {
          formatted
          cents
        }
        compareAtPrice {
          formatted
          cents
          free
        }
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
      price {
        formatted
        cents
      }
      compareAtPrice {
        formatted
        cents
        free
      }
      inventory
      title
      currency
      formattedOptions
      listing {
        id
        thumbnails: media(variant: small) {
          url
        }
      }
    }
  `,
})
