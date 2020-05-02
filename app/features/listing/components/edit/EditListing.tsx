import React from 'react'
import {Formik} from 'formik'
import {Form} from 'components'
import {createFragmentContainer, graphql} from 'react-relay'
import {StyleSheet} from 'react-native'
import ListingFormTitle from '../misc/ListingFormTitle'
import EditListingVariants from './EditListingVariants'
import EditListingPhotos from './EditListingPhotos'

interface EditListingProps {
  listing: EditListing_listing
}

const EditListing = ({listing}: EditListingProps) => {
  const initialValues = {
    ...listing,
    mediaUris: listing.media.map((media) => media.url),
  }

  return (
    <Formik<EditListingForm>
      initialValues={initialValues}
      onSubmit={console.log}>
      <Form>
        <Form.Group style={styles.details}>
          <Form.InputRow name="title" title="Title" />
          <Form.InputRow name="description" title="Description" multiline />
          {!listing.hasVariants && (
            <>
              <Form.MoneyRow
                name="price"
                title="Price"
                currency={listing.currency}
              />
              <Form.MoneyRow
                name="compareAtPrice"
                title="Compare At Price"
                message="The price that the listing original would have sold for, when an item is on sale."
                currency={listing.currency}
              />
              <Form.InputRow name="inventory" title="Inventory" />
            </>
          )}
        </Form.Group>
        <EditListingPhotos listing={listing} />
        {listing.hasVariants && <EditListingVariants listing={listing} />}
        <ListingFormTitle />
      </Form>
    </Formik>
  )
}

const styles = StyleSheet.create({
  details: {
    marginBottom: 15,
    marginTop: -15,
  },
})

export default createFragmentContainer(EditListing, {
  listing: graphql`
    fragment EditListing_listing on Listing {
      id
      title
      description
      acceptsOffers
      minimumOffer
      price {
        formatted
        cents
      }
      inventory
      compareAtPrice {
        formatted
        cents
      }
      options {
        id
        name
        position
        slug
      }
      hasVariants
      variants {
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
        }
        inventory
        grams
        option1
        option2
        option3
        ...ListingRow_variant
      }
      acceptDate
      withdrawDate
      state
      rejectDate
      rejectReason
      currency
      media(variant: medium) {
        type
        position
        url
      }
    }
  `,
})
