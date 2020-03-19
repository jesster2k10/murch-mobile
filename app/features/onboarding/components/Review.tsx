import React from 'react'
import {useFormikContext} from 'formik'
import {TextRow} from 'components'
import styled from 'styled-components/native'
import {FormGroup} from 'components/form/FormGroup'
import FormErrorMessages from 'components/form/FormErrorMessages'
import {fonts} from 'theme'
import {OnboardingForm} from '../form/schema'
import useSetupStore from '../hooks/useSetupStore'

const Review = () => {
  const {values} = useFormikContext<OnboardingForm>()
  const {validationErrors} = useSetupStore()
  return (
    <>
      <FormErrorMessages messages={validationErrors?.fullMessages} />
      <FormGroup message="Please take a moment to review your details. You will be re-directed to Stripe to continue setting up your payments." />
      <FormGroup title="Shop Settings" titleStyle={fonts.captionUppercase}>
        <TextRow title="Name" value={values.name} />
        <TextRow
          title="Avatar"
          value={<Avatar source={{uri: values.avatarUri}} />}
        />
        <TextRow title="Bio" value={values.bio} />
        <TextRow title="Currency" value={values.shopAttributes.currency} />
        <TextRow title="Language" value={values.shopAttributes.isoLanguage} />
        <TextRow title="Country" value={values.shopAttributes.countryCode} />
      </FormGroup>
      <FormGroup title="Payments" titleStyle={fonts.captionUppercase}>
        <TextRow title="Country" value={values.stripe.country} />
        <TextRow title="First Name" value={values.stripe.first_name} />
        <TextRow title="Last Name" value={values.stripe.first_name} />
        {values.stripe.phone ? (
          <TextRow title="Phone" value={values.stripe.phone} />
        ) : null}
      </FormGroup>
    </>
  )
}

const Avatar = styled.Image`
  width: 25px;
  height: 25px;
  border-radius: 20px;
`

export default Review
