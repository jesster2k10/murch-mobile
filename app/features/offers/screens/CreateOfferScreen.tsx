import React from 'react'
import {Formik} from 'formik'
import {Container, Form} from 'components'
import {useRoute} from '@react-navigation/native'

const CreateOfferScreen = () => {
  const {params: {listing = {}} = {}} = useRoute<any>()
  const initialValues = {
    amount: 0,
  }

  return (
    <Container>
      <Formik initialValues={initialValues} onSubmit={console.log}>
        <Form>
          <Form.SubmitHeader leftType="close" />
          <Form.MoneyRow
            name="amount"
            title="Amount"
            currency={listing.currency}
          />
        </Form>
      </Formik>
    </Container>
  )
}

export default CreateOfferScreen
