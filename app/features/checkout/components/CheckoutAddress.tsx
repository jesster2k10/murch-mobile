import React, {useEffect} from 'react'
import {graphql, createFragmentContainer} from 'react-relay'
import {Section, TextRow} from 'components'
import {PickerActions} from 'navigation/actions'
import {useFormikContext} from 'formik'
import {useSelector} from 'react-redux'
import {useTheme} from 'styled-components'
import formatAddress from 'features/address/util/formatAddress'
import {CheckoutAddress_viewer} from 'generated/CheckoutAddress_viewer.graphql'
import selectors from '../store/selectors'
import {CheckoutFormValues} from '../form/schema'

interface CheckoutAddressProps {
  viewer: CheckoutAddress_viewer
}

const CheckoutAddress = (_: CheckoutAddressProps) => {
  const {setFieldValue, values} = useFormikContext<CheckoutFormValues>()
  const {fonts} = useTheme()
  const selected = useSelector(selectors.selectedAddress)
  const hasSelection = values.addressId && selected
  useEffect(() => {
    setFieldValue('addressId', selected?.id)
    setFieldValue('address', selected)
  }, [selected])

  return (
    <Section title="Delivery Address">
      {values.address && (
        <TextRow
          title={formatAddress(values.address).title}
          message={formatAddress(values.address).address}
          titleStyle={{fontFamily: fonts.medium}}
        />
      )}
      <TextRow
        title={
          !hasSelection ? 'Select an Address' : 'Select a Different Address'
        }
        onPress={() => PickerActions.openAddressPicker('checkout')}
      />
    </Section>
  )
}

export default createFragmentContainer(CheckoutAddress, {
  viewer: graphql`
    fragment CheckoutAddress_viewer on User {
      id
    }
  `,
})
