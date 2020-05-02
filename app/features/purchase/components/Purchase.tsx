import React, {useState} from 'react'
import {View} from 'react-native'
import {createFragmentContainer, graphql} from 'react-relay'
import {Text, NavigationButton} from 'components'
import styled from 'styled-components/native'
import isEmpty from 'lodash/isEmpty'
import {truncate} from 'utils/strings'
import {Purchase_listing} from 'generated/Purchase_listing.graphql'
import Variants from './Variants'
import Shipping from './Shipping'
import PurchaseOptions from './PurchaseOptions'

interface PurchaseProps {
  listing: Purchase_listing
}

const Purchase = ({listing}: PurchaseProps) => {
  const [page, setPage] = useState(listing.hasVariants ? 0 : 1)
  const [chosenRate, onChooseRate] = useState<any>(null)
  const [chosenVariant, onChooseVariant] = useState<any>(
    !listing.hasVariants ? listing.defaultVariant : null,
  )
  const onSelectRate = (rate: any, checked: boolean) => {
    if (checked) {
      onChooseRate(rate)
    } else {
      onChooseRate(null)
    }
  }

  const renderPage = () => {
    switch (page) {
      case 0:
        return (
          <Variants
            listing={listing}
            onChooseVariant={onChooseVariant}
            chosenVariant={chosenVariant}
          />
        )
      case 1:
        return (
          <Shipping
            listing={listing}
            selectedRate={chosenRate}
            onSelectRate={onSelectRate}
          />
        )
      case 2:
        return (
          <PurchaseOptions
            listing={listing}
            chosenVariant={chosenVariant}
            chosenRate={chosenRate}
          />
        )
      default:
        return null
    }
  }
  const showNext =
    (page === 0 && !isEmpty(chosenVariant)) ||
    (page === 1 && !isEmpty(chosenRate))
  const showBack = listing.hasVariants ? page > 0 : page > 1
  const showClose = listing.hasVariants ? page === 0 : page === 1

  return (
    <>
      <Header>
        {showClose && <NavigationButton type="close" />}
        {showBack && (
          <NavigationButton
            icon="arrow-left"
            onPress={() => setPage((old) => old - 1)}
          />
        )}
        <Title>{truncate(listing.title, 40)}</Title>
        {showNext && (
          <NavigationButton
            icon="arrow-right"
            onPress={() => setPage((old) => old + 1)}
          />
        )}
        {!showNext && <View />}
      </Header>
      {renderPage()}
    </>
  )
}

const Header = styled.View`
  padding-left: ${({theme}) => theme.containerPadding}px;
  padding-right: ${({theme}) => theme.containerPadding}px;
  flex-direction: row;
  justify-content: space-between;
  align-items: center;
  padding-bottom: 10px;
  ${({theme}) => theme.borderBottom}
`

const Title = styled(Text)`
  font-size: 15;
`

export default createFragmentContainer(Purchase, {
  listing: graphql`
    fragment Purchase_listing on Listing {
      id
      title
      price {
        cents
        formatted
      }
      currency
      hasVariants
      defaultVariant {
        id
        title
        inventory
        price {
          cents
          formatted
        }
        compareAtPrice {
          cents
          formatted
        }
        option1
        option2
        option3
        listing {
          shop {
            id
          }
        }
      }
      variants {
        id
        title
        inventory
        price {
          cents
          formatted
        }
        compareAtPrice {
          cents
          formatted
        }
        option1
        option2
        option3
        listing {
          shop {
            id
          }
        }
        ...ListingRow_variant
      }
      options {
        id
        name
        values
        position
      }
      user {
        username
      }
      # TODO: change to viewer's country
      shippingRates(countryCodes: ["IE"]) {
        ...ShippingRate_rate
      }
      ...ListingRow_listing
    }
  `,
})
