import React from 'react'
import {Form, AddImageGrid} from 'components'
import {graphql, createFragmentContainer} from 'react-relay'
import {CreateListing_viewer} from 'generated/CreateListing_viewer.graphql'
import {Formik} from 'formik'
import {StyleSheet, Platform} from 'react-native'
import {themeStyles, fonts} from 'theme'
import {CategoriesActions} from 'navigation/actions'
import {initialValues} from '../../forms/create'
import CreateListingTitle from './CreateListingTitle'
import ListingFormTitle from '../misc/ListingFormTitle'
import CreateListingPhotos from './CreateListingPhotos'
import CreateListingVariations from './CreateListingVariations'
import CreateListingShipping from './CreateListingShipping'
import RangeSlider from '@jesster2k10/react-native-range-slider'
import {View} from 'react-native-animatable'

interface CreateListingProps {
  viewer?: CreateListing_viewer
}

const {Group, InputRow, MoneyRow, TextRow, SubmitHeader} = Form

const CreateListing = ({viewer}: CreateListingProps) => {
  return (
    <Formik initialValues={initialValues} onSubmit={console.log}>
      <Form style={{flex: 1}}>
        <Group
          title="Details"
          message="Let the world all about your item and why they're going to love it.">
          <CreateListingTitle />
          <InputRow
            name="description"
            title="Description"
            placeholder="Some fancy description"
            message="Keep your descriptions short and sweet"
            numberOfLines={Platform.OS === 'ios' ? 999 : undefined}
            multiline
          />
          <TextRow
            title="Category"
            onPress={CategoriesActions.goToCategories}
          />
        </Group>
        <CreateListingPhotos />
        <Group title="Pricing and Inventory" style={styles.section}>
          <MoneyRow
            name="price"
            title="Selling Price"
            currency={viewer?.shop?.currency}
          />
          <CreateListingVariations />
        </Group>
        <CreateListingShipping viewer={viewer} />
        <SubmitHeader />
        <ListingFormTitle defaultTitle="Sell" />
      </Form>
    </Formik>
  )
}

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
