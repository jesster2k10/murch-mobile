import React, {useEffect} from 'react'
import {createFragmentContainer, graphql} from 'react-relay'
import {Formik} from 'formik'
import {Form, Whisper} from 'components'
import {UpdateVariantMutation} from 'mutations'
import ProgressHUD from '@jesster2k10/rn-progress-hud'
import isEmpty from 'lodash/isEmpty'
import get from 'lodash/get'
import {useNavigation} from '@react-navigation/native'
import {EditVariant_variant} from 'generated/EditVariant_variant.graphql'

interface EditVariantProps {
  variant: EditVariant_variant
}

const EditVariant = ({variant}: EditVariantProps) => {
  const {
    listing: {options},
  } = variant
  const [
    updateVariant,
    {loading, error, response},
  ] = UpdateVariantMutation.useCommit()
  const {goBack} = useNavigation()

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
    if (!isEmpty(response?.updateVariant?.errors)) {
      ProgressHUD.show(null, 'error')
    } else if (
      response &&
      response.updateVariant &&
      response.updateVariant.variant
    ) {
      ProgressHUD.show(null, 'success')
      goBack()
    }
  }, [response])

  return (
    <Formik initialValues={variant} onSubmit={updateVariant}>
      <Form>
        <Form.SubmitHeader loading={loading} />
        <Form.ErrorMessages
          messages={response?.updateVariant?.errors?.fullMessages}
        />
        <Form.Group>
          <Form.InputRow name="title" title="Title" />
          <Form.MoneyRow
            name="price"
            title="Price"
            currency={variant.currency}
          />
          <Form.MoneyRow
            name="compareAtPrice"
            title="Compare At Price"
            currency={variant.currency}
          />
        </Form.Group>
        <Form.Group style={{marginTop: 15}}>
          <Form.InputRow
            name="option1"
            title={get(options, '[0].name', 'Option 1')}
          />
        </Form.Group>
      </Form>
    </Formik>
  )
}

export default createFragmentContainer(EditVariant, {
  variant: graphql`
    fragment EditVariant_variant on ListingVariant {
      id
      variantId: id
      title
      price {
        cents
        formatted
      }
      compareAtPrice {
        cents
        formatted
      }
      inventory
      grams
      option1
      option2
      option3
      currency
      listing {
        options {
          name
          values
        }
      }
    }
  `,
})
