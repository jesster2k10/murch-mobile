import React from 'react'
import {StyleSheet} from 'react-native'
import {Purchase_listing} from 'generated/Purchase_listing.graphql'
import {TextRow} from 'components'
import {fonts, fontSizes} from 'theme'
import {formatMoney} from 'utils/money'
import {truncate} from 'utils/strings'
import {useNavigation} from '@react-navigation/native'
import {AddItemToCartMutation} from 'mutations'

interface PurchaseOptionsProps {
  listing: Purchase_listing
  chosenVariant?: Purchase_listing['variants'][0] | null
  chosenRate?: any
}

const PurchaseOptions = ({
  listing,
  chosenVariant,
  chosenRate,
}: PurchaseOptionsProps) => {
  const {goBack} = useNavigation()
  const addItemToCart = AddItemToCartMutation.useCommit()
  const title = chosenVariant?.title || listing.title
  const price = chosenVariant?.price || listing.price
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
      <TextRow
        {...commonProps}
        title="Add to cart"
        message={`Add ${truncate(title, 55)} to cart`}
        icon="shopping-bag"
        onPress={() => addItemToCart(chosenVariant, chosenRate)}
      />
      <TextRow
        {...commonProps}
        title="Buy now"
        message={`Purchase now for ${formatMoney(
          price,
          listing.currency,
        )} + shipping`}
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
