import React, {memo, useEffect} from 'react'
import {Form, Whisper} from 'components'
import {graphql, createFragmentContainer} from 'react-relay'
import {Formik} from 'formik'
import {CreateListingMutation} from 'mutations'
import {ListingActions} from 'navigation/actions'
import ProgressHUD from '@jesster2k10/rn-progress-hud'
import isEmpty from 'lodash/isEmpty'
import {CreateListing_viewer} from 'generated/CreateListing_viewer.graphql'
import {initialValues} from '../../forms/create'
import ListingFormTitle from '../misc/ListingFormTitle'
import Section from '../misc/Section'
import CreateListingPhotos from './CreateListingPhotos'
import CreateListingVariations from './CreateListingVariations'
import CreateListingShipping from './CreateListingShipping'
import CreateListingDetails from './CreateListingDetails'
import CreateListingSettings from './CreateListingSettings'

interface CreateListingProps {
  viewer?: CreateListing_viewer | null
}

const CreateListing = memo(({viewer}: CreateListingProps) => {
  const [
    createListing,
    {loading, error, response},
  ] = CreateListingMutation.useCommit()

  useEffect(() => {
    if (loading) {
      ProgressHUD.show()
    }
  }, [loading])

  useEffect(() => {
    if (error) {
      ProgressHUD.show(null, 'error')
      Whisper.whistle(error.message, {theme: 'error', duration: 'short'})
    }
  }, [error])

  useEffect(() => {
    if (!isEmpty(response?.createListing?.errors)) {
      ProgressHUD.show(null, 'error')
    } else if (
      response &&
      response.createListing &&
      response.createListing.listing
    ) {
      ProgressHUD.show(null, 'success')
      ListingActions.goToListing(response.createListing.listing)
    }
  }, [response])

  return (
    <Formik initialValues={initialValues} onSubmit={createListing}>
      <Form backgroundStyle="grouped">
        <Form.SubmitHeader leftType="close" />
        <Form.ErrorMessages
          messages={response?.createListing?.errors?.fullMessages}
        />
        <CreateListingDetails />
        <CreateListingPhotos />
        <Section title="Pricing and Inventory">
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
        </Section>
        <CreateListingShipping viewer={viewer} />
        <CreateListingSettings viewer={viewer} />
        <ListingFormTitle defaultTitle="Sell" />
      </Form>
    </Formik>
  )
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
