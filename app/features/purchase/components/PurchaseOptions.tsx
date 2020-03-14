import React from 'react'
import {StyleSheet} from 'react-native'
import {Purchase_listing} from 'generated/Purchase_listing.graphql'
import {TextRow} from 'components'
import {fonts, fontSizes} from 'theme'
import {formatMoney} from 'utils/money'
import {truncate} from 'utils/strings'
import {useNavigation} from '@react-navigation/native'
import TopBar from './TopBar'

interface PurchaseOptionsProps {
  listing: Purchase_listing
  hideTopBar?: boolean
}

const PurchaseOptions = ({listing, hideTopBar}: PurchaseOptionsProps) => {
  const {goBack} = useNavigation()
  const commonProps = {
    titleStyle: styles.title,
    messageStyle: styles.message,
    small: true,
    onPress: () => {
      goBack()
    },
  }

  return (
    <>
      {!hideTopBar && <TopBar listing={listing} />}
      <TextRow
        {...commonProps}
        title="Add to cart"
        message={`Add ${truncate(listing.title, 25)} to cart`}
        icon="shopping-bag"
      />
      <TextRow
        {...commonProps}
        title="Buy now"
        message={`Purchase now for ${formatMoney(
          listing.price,
          listing.currency,
        )}`}
        icon="tag"
      />
      <TextRow {...commonProps} title="Make an Offer" icon="dollar-sign" />
    </>
  )
}

const styles = StyleSheet.create({
  message: {
    ...fonts.small,
    color: 'grey',
  },
  title: {
    ...fonts.medium,
    fontSize: fontSizes.small,
  },
})

export default PurchaseOptions
