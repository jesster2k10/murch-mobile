import React from 'react'
import {Platform} from 'react-native'
import {CreateListing_viewer} from 'generated/CreateListing_viewer.graphql'
import {Form} from 'components'
import CreateListingTitle from './CreateListingTitle'
import CreateListingCategory from './CreateListingCategory'

interface CreateListingDetailsProps {
  viewer?: CreateListing_viewer | null
}

const CreateListingDetails = ({viewer}: CreateListingDetailsProps) => {
  return (
    <Form.Group
      title="Details"
      message="Let the world all about your item and why they're going to love it.">
      <CreateListingTitle />
      <Form.InputRow
        name="description"
        title="Description *"
        placeholder="Some fancy description"
        message="Keep your descriptions short and sweet"
        numberOfLines={Platform.select({ios: 999})}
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
  )
}

export default CreateListingDetails
