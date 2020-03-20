/* eslint-disable react/jsx-curly-newline */
import React from 'react'
import {Form} from 'components'
import {useFormikContext, FieldArray} from 'formik'
import {EditListing_listing} from 'generated/EditListing_listing.graphql'
import styled from 'styled-components/native'

interface EditListingVariants {
  listing: EditListing_listing
}

const EditListingVariants = ({listing}: EditListingVariants) => {
  const {
    values: {variants},
  } = useFormikContext<EditListing_listing>()
  const name = (key: string, index: number) => `variants.${index}.${key}`
  return (
    <Group
      title="Variations"
      message="Add available options like color or size. Buyers can choose from these during checkout">
      <FieldArray name="variants">
        {() =>
          variants.map((_, index) => (
            <Variant>
              <Form.InputRow name={name('title', index)} title="Title" />
              <Form.MoneyRow
                name={name('price', index)}
                title="Price"
                currency={listing.currency}
              />
            </Variant>
          ))
        }
      </FieldArray>
    </Group>
  )
}

const Variant = styled.View``

const Group = styled(Form.Group)`
  ${({theme}) => theme.borderTop};
  margin-top: 15px;
`

export default EditListingVariants
