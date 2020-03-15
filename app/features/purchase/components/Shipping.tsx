/* eslint-disable react/jsx-one-expression-per-line */
import React from 'react'
import {View, TouchableOpacity} from 'react-native'
import {Text, Small, ShippingRate} from 'components'
import {Purchase_listing} from 'generated/Purchase_listing.graphql'
import isEmpty from 'lodash/isEmpty'
import styled from 'styled-components/native'
import get from 'lodash/get'
import {ShippingRate_rate} from 'generated/ShippingRate_rate.graphql'

interface ShippingProps {
  listing: Purchase_listing
  selectedRate?: ShippingRate_rate
  onSelectRate: (
    rate: Omit<ShippingRate_rate, ' $refType'>,
    checked: boolean,
  ) => void
}

const Shipping = ({listing, selectedRate, onSelectRate}: ShippingProps) => {
  if (!listing.shippingRates || isEmpty(listing.shippingRates)) {
    return (
      <EmptyState>
        <Text>No shipping rates were found for your region.</Text>
        <EmptyStateMessage>
          Please message {listing.user.username} for more information, or
          consider{' '}
          <EmptyStateAction>changing your shipping address</EmptyStateAction>
        </EmptyStateMessage>
      </EmptyState>
    )
  }

  return (
    <>
      {listing.shippingRates?.map(rate => (
        <ShippingRate
          key={get(rate, '__id')}
          rate={rate}
          checked={selectedRate}
          setChecked={onSelectRate}
        />
      ))}
    </>
  )
}

const EmptyState = styled.View`
  justify-content: center;
  align-items: center;
  height: 150px;
  padding-left: 15px;
  padding-right: 15px;
`

const EmptyStateMessage = styled(Small)`
  color: grey;
  margin-top: 10px;
  text-align: center;
  line-height: 22.5px;
`

const EmptyStateAction = styled(EmptyStateMessage)`
  font-family: ${({theme}) => theme.fonts.medium};
`

export default Shipping
