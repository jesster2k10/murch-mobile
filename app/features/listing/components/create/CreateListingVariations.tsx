/* eslint-disable react/jsx-curly-newline */
import React from 'react'
import {Form, Button} from 'components'
import {useFormikContext, FieldArray} from 'formik'
import isEmpty from 'lodash/isEmpty'
import styled from 'styled-components/native'
import {ListingActions} from 'navigation/actions'
import {CreateListingForm} from '../../forms/create'

const {Group} = Form

const CreateListingVariations = () => {
  const {values} = useFormikContext<CreateListingForm>()
  return (
    <Group
      title="Variations"
      message="Add available options like color or size. Buyers can choose from these during checkout">
      <FieldArray name="variants">
        {_ =>
          !isEmpty(values.variants) ? (
            <></>
          ) : (
            <Children>
              <Button onPress={ListingActions.goToCreateVariation}>
                Add Variations
              </Button>
            </Children>
          )
        }
      </FieldArray>
    </Group>
  )
}

const Children = styled.View`
  padding: ${({theme}) => theme.containerPadding}px;
`

export default CreateListingVariations
