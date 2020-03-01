import React from 'react'
import {createFragmentContainer, graphql} from 'react-relay'
import {EditProfile_viewer} from 'generated/EditProfile_viewer.graphql'
import {Form, Row} from 'components'
import {Formik} from 'formik'
import {fonts} from 'theme'
import editProfileValidationSchema from '../validation/editProfile'

interface EditProfileProps {
  viewer: EditProfile_viewer
}

const {InputRow, SwitchRow, Group, TextRow} = Form

const EditProfile = ({viewer}: EditProfileProps) => {
  return (
    <Formik
      initialValues={viewer}
      onSubmit={console.log}
      validationSchema={editProfileValidationSchema}>
      {({setFieldValue: setField, values}) => (
        <Form>
          <InputRow name="name" title="Name" />
          <InputRow name="bio" title="Bio" multiline numberOfLines={200} />

          <Group title="shop settings" titleStyle={fonts.captionUppercase}>
            <TextRow title="Feed Layout" onPress={console.log} />
            <TextRow title="Policies" onPress={console.log} />
            <InputRow
              name="shop.currency"
              placeholder="USD"
              title="Selling Currency"
              message="This is the currency used for all your listings, not the one associated with payouts."
            />
            <SwitchRow
              name="shop.vacationEnabled"
              title="Vacation Enabled"
              message="Prevent customers from purchasing items for your store while you are away"
              onValueChange={value => setField('shop.vacationEnabled', value)}
            />
            {values.shop?.vacationEnabled && (
              <>
                <InputRow
                  name="shop.vacationMessage"
                  title="Vacation Message"
                  message="Leave a message for customers while you are on vacation mode"
                  numberOfLines={10}
                />
              </>
            )}
          </Group>

          <Group
            title="private settings"
            titleStyle={fonts.captionUppercase}
            message="These settings are not displayed on your public profile.">
            <InputRow name="firstName" title="First Name" />
            <InputRow name="lastName" title="Last Name" />
            <InputRow name="dateOfBirth" title="Date of Birth" />
          </Group>
        </Form>
      )}
    </Formik>
  )
}

export default createFragmentContainer(EditProfile, {
  viewer: graphql`
    fragment EditProfile_viewer on User {
      id
      username
      name
      firstName
      lastName
      dateOfBirth
      avatar
      bio
      shop {
        currency
        vacationEnabled
        vacationUntill
        vacationMessage
        announcement
        policyWelcome
        policyAdditional
        policyShipping
        policyRefunds
      }
    }
  `,
})
