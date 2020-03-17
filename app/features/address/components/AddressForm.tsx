import React, {useEffect, useState} from 'react'
import {Formik} from 'formik'
import {
  Form,
  TextRow,
  NavigationButtons,
  NavigationButton,
  SpinnerOverlay,
  Whisper,
} from 'components'
import {graphql, createFragmentContainer} from 'react-relay'
import {AddressForm_address} from 'generated/AddressForm_address.graphql'
import {useNavigation} from '@react-navigation/native'
import {PickerActions} from 'navigation/actions'
import CountrySelection from './CountrySelection'
import addressValidationSchema from '../forms/validation'
import {KeyboardAwareScrollView} from 'react-native-keyboard-aware-scroll-view'
import {CreateAddressMutation} from 'mutations'

const {InputRow, Submit, ErrorMessages} = Form

interface AddressFormProps {
  address?: AddressForm_address | null
}

const AddressForm = ({address = null}: AddressFormProps) => {
  const initialValues = address || {
    line1: '',
    line2: '',
    firstName: '',
    lastName: '',
    company: '',
    city: '',
    state: '',
    postalCode: '',
    country: {
      code: '',
      name: '',
    },
  }

  const {setOptions, goBack} = useNavigation()
  const [submitErrors, setSubmitErrors] = useState<readonly string[]>()
  const [createAddress, {loading, response}] = CreateAddressMutation.useCommit()

  useEffect(() => {
    console.log(response)
    if (response?.createAddress?.errors) {
      const {fullMessages} = response?.createAddress?.errors
      setSubmitErrors(fullMessages)
      Whisper.whistle('Failed to create address', {
        theme: 'error',
        duration: 'short',
      })
    } else if (response?.createAddress?.addressEdge) {
      Whisper.whistle('Created address')
      goBack()
    }
  }, [response])

  setOptions({
    headerLeft: () => (
      <NavigationButtons>
        <NavigationButton type="back" />
      </NavigationButtons>
    ),
  })

  return (
    <Formik
      initialValues={initialValues as any}
      onSubmit={createAddress}
      validationSchema={addressValidationSchema}
      validateOnChange
      validateOnBlur>
      {({values}) => (
        <KeyboardAwareScrollView>
          <SpinnerOverlay visible={loading} />
          <Form>
            <ErrorMessages messages={submitErrors} />
            <InputRow name="firstName" title="First Name" placeholder="John" />
            <InputRow name="lastName" title="Last Name" placeholder="Doe" />
            <InputRow
              name="line1"
              title="Address Line 1"
              placeholder="House Number"
            />
            <InputRow
              name="line2"
              title="Address Line 2"
              placeholder="Street Address"
            />
            <InputRow name="city" title="City" placeholder="City" />
            <InputRow name="state" title="State/Province" placeholder="State" />
            <InputRow
              name="postalCode"
              title="Zip/Postal Code"
              placeholder="Postal Code"
            />
            <TextRow
              title="Country"
              onPress={() => PickerActions.openCountryPicker('addressForm')}
              message={values.country?.name}
              small
            />
            <CountrySelection />
            <Submit title="Submit" bottomSpacing={25} />
          </Form>
        </KeyboardAwareScrollView>
      )}
    </Formik>
  )
}

const EditAddressForm = createFragmentContainer(AddressForm, {
  address: graphql`
    fragment AddressForm_address on Address {
      id
      firstName
      lastName
      company
      line1
      line2
      city
      state
      postalCode
      country {
        code
        name
      }
    }
  `,
})

export {EditAddressForm}
export default AddressForm
