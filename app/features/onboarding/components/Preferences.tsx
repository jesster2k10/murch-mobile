import React from 'react'
import {Form} from 'components'
import countries from 'features/pickers/static/countries'
import currencies from 'lib/static/currencies'
import languages from 'lib/static/languages'

const {PickerRow} = Form

const Preferences = () => {
  return (
    <Form>
      <Form.Group message="Once these settings are saved, they cannot be changed again." />
      <PickerRow
        name="shopAttributes.currency"
        title="Currency"
        items={currencies.map(currency => ({
          value: currency.code,
          label: `${currency.symbol} ${currency.name}`,
        }))}
        message="The currency used to price your items"
      />
      <PickerRow
        name="shopAttributes.countryCode"
        items={countries.map(country => ({
          value: country.code,
          label: country.name,
        }))}
        title="Country"
        placeholder="Pick a country"
        message="The country your store is based"
      />
      <PickerRow
        name="shopAttributes.isoLanguage"
        items={languages.map(language => ({
          value: language.code.toUpperCase(),
          label: `${language.name} (${language.nativeName})`,
        }))}
        title="Language"
        placeholder="Pick a language"
        message="The default language you will use to describe your listings"
      />
    </Form>
  )
}

export default Preferences
