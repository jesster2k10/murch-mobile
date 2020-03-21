/* eslint-disable react/jsx-curly-newline */
import React from 'react'
import {Form, ListingRow} from 'components'
import {useFormikContext, FieldArray} from 'formik'
import {EditListing_listing} from 'generated/EditListing_listing.graphql'
import styled from 'styled-components/native'
import {ListingActions} from 'navigation/actions'

interface EditListingVariants {
  listing: EditListing_listing
}

const EditListingVariants = ({listing}: EditListingVariants) => {
  return (
    <Group
      title="Variations"
      message="Add available options like color or size. Buyers can choose from these during checkout">
      {listing.variants.map(variant => (
        <ListingRow
          variant={variant}
          onPress={() => ListingActions.goToEditVariant(variant)}
          showOptions
          showDisclosure
        />
      ))}
    </Group>
  )
}

const Variant = styled.View``

const Group = styled(Form.Group)`
  ${({theme}) => theme.borderTop};
  margin-top: 15px;
`

export default EditListingVariants
