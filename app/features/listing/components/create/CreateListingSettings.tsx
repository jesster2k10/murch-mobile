import React, {memo} from 'react'
import {useFormikContext} from 'formik'
import {Form} from 'components'
import Section from '../misc/Section'

interface CreateListingSettingsProps {
  viewer?: CreateListing_viewer | null
}

const CreateListingSettings = ({viewer}: CreateListingSettingsProps) => {
  const {values} = useFormikContext<CreateListingForm>()
  return (
    <Section title="Settings">
      <Form.SwitchRow name="acceptsOffers" title="Accept Offers" small />
      {values.acceptsOffers && (
        <Form.MoneyRow
          name="minimumOffer"
          title="Minimum Offer"
          message="Any offers below this amount will be automatically rejected"
          currency={viewer?.shop?.currency}
        />
      )}
      <Form.SwitchRow
        name="acceptsPickup"
        title="Accept Local Pickup"
        message="Let buyers know you can deliver the item in person"
        small
      />
      {values.acceptsPickup && (
        <Form.MoneyRow
          name="pickupFee"
          title="Pickup Fee"
          message="A charge for delivering the item in person, opposed to shipping fees"
          currency={viewer?.shop?.currency}
        />
      )}
    </Section>
  )
}

export default memo(CreateListingSettings)
