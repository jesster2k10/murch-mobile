import React from 'react'
import {createFragmentContainer, graphql} from 'react-relay'
import {ShippingRate_rate} from 'generated/ShippingRate_rate.graphql'
import {CheckRow} from 'components/form'
import {StyleSheet} from 'react-native'
import {fonts} from 'theme'

type Rate = Omit<ShippingRate_rate, ' $refType'>

interface ShippingRateProps {
  rate: ShippingRate_rate
  checked?: Rate
  setChecked: (rate: Rate, checked: boolean) => void
}

const ShippingRate = ({rate, checked, setChecked}: ShippingRateProps) => {
  const title =
    rate.primaryCost.cents > 0
      ? `Fixed Rate - ${rate.primaryCost.formatted}`
      : 'Free Shipping'
  const renderMessage = () => {
    let message = ''
    if (rate.minimumDays) {
      message = `${rate.minimumDays}`
      if (!rate.maximumDays) {
        message = `${message} days`
      }
    }

    if (rate.maximumDays) {
      message = `${message} to ${rate.maximumDays} days`
    }

    message = `${message} ${rate.tracking ? 'tracked' : 'untracked'}`
    return message
  }

  return (
    <CheckRow
      title={title}
      message={renderMessage()}
      messageStyle={styles.message}
      value={checked?.id === rate.id}
      onChange={(value) => setChecked(rate, value)}
    />
  )
}

const styles = StyleSheet.create({
  message: {
    ...fonts.small,
    color: 'grey',
  },
})

export default createFragmentContainer(ShippingRate, {
  rate: graphql`
    fragment ShippingRate_rate on ShippingRate {
      id
      primaryCost {
        cents
        formatted
      }
      secondaryCost {
        cents
        formatted
      }
      minimumDays
      maximumDays
      tracking
      currency
      destinationCountry {
        name
      }
    }
  `,
})
