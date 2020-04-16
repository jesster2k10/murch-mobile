import React from 'react'
import {Form} from 'components'
import {StyleSheet} from 'react-native'
import {fonts, fontFamilies} from 'theme'
import countries from 'features/pickers/static/countries'

const SetupPayments = () => {
  return (
    <Form>
      <Form.Group
        title="How you'll be getting paid"
        message="MURCH uses Stripe Payments to make sure you get paid on time, with low fees, and to keep your personal bank and details secure."
      />
      <Form.Group
        title="To start, where is your bank located?"
        titleStyle={styles.bankTitle}>
        <Form.PickerRow
          name="stripe.country"
          items={countries.map((country) => ({
            value: country.code,
            label: country.name,
          }))}
          placeholder="Pick a country"
          message="Once your country has been set, it cannot be changed."
        />
      </Form.Group>
      <Form.Group
        title="Okay, now we need a few personal details."
        titleStyle={styles.bankTitle}
        message="None of your information is sent to our servers. It is used only for verification purposes as required by Stripe Payments."
        messageStyle={{color: 'grey'}}>
        <Form.InputRow
          name="stripe.first_name"
          title="First Name *"
          placeholder="John"
        />
        <Form.InputRow
          name="stripe.last_name"
          title="Last Name *"
          placeholder="Doe"
        />
        <Form.InputRow
          name="stripe.phone"
          title="Phone"
          placeholder="+1 (555) 455-455"
        />
      </Form.Group>
    </Form>
  )
}

const styles = StyleSheet.create({
  bankTitle: {
    ...fonts.small,
    fontFamily: fontFamilies.medium,
  },
})

export default SetupPayments
