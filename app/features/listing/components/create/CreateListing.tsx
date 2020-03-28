import React, {memo} from 'react'
import {Form} from 'components'
import {graphql, createFragmentContainer} from 'react-relay'
import {CreateListing_viewer} from 'generated/CreateListing_viewer.graphql'
import {Formik} from 'formik'
import {StyleSheet, Platform} from 'react-native'
import {themeStyles} from 'theme'
import {initialValues} from '../../forms/create'
import CreateListingTitle from './CreateListingTitle'
import ListingFormTitle from '../misc/ListingFormTitle'
import CreateListingPhotos from './CreateListingPhotos'
import CreateListingVariations from './CreateListingVariations'
import CreateListingShipping from './CreateListingShipping'
import CreateListingCategory from './CreateListingCategory'

interface CreateListingProps {
  viewer?: CreateListing_viewer | null
}

const CreateListing = memo(({viewer}: CreateListingProps) => {
  return (
    <Formik initialValues={initialValues} onSubmit={console.log}>
      <Form>
        <Form.SubmitHeader leftType="close" />
        <Form.Group
          title="Details"
          message="Let the world all about your item and why they're going to love it.">
          <CreateListingTitle />
          <Form.InputRow
            name="description"
            title="Description"
            placeholder="Some fancy description"
            message="Keep your descriptions short and sweet"
            numberOfLines={Platform.OS === 'ios' ? 999 : undefined}
            multiline
          />
          <CreateListingCategory />
          <Form.PickerRow
            name="condition"
            title="Item Condition"
            items={[
              {value: 'NEW', label: 'New/Never Worn'},
              {value: 'LIKE_NEW', label: 'Like New'},
              {value: 'USED', label: 'Used'},
              {value: 'HEAVILY_USED', label: 'Heavily Used'},
            ]}
          />
        </Form.Group>
        <CreateListingPhotos />
        <Form.Group title="Pricing and Inventory" style={styles.section}>
          <Form.MoneyRow
            name="price"
            title="Selling Price"
            currency={viewer?.shop?.currency}
          />
          <Form.InputRow
            name="inventory"
            title="Inventory"
            placeholder="Inventory"
            keyboardType="number-pad"
            message="The number of this item you have available for sale."
          />
          <CreateListingVariations />
        </Form.Group>
        <CreateListingShipping viewer={viewer} />
        <Form.Group title="Settings" style={styles.section}>
          <Form.SwitchRow name="acceptsOffers" title="Accepts Offers" small />
        </Form.Group>
        <ListingFormTitle defaultTitle="Sell" />
      </Form>
    </Formik>
  )
})

const styles = StyleSheet.create({
  section: {
    marginTop: 15,
    ...themeStyles.borderTop,
    ...themeStyles.borderBottom,
  },
})

export default createFragmentContainer(CreateListing, {
  viewer: graphql`
    fragment CreateListing_viewer on User {
      id
      shop {
        currency
        country {
          code
        }
      }
    }
  `,
})
