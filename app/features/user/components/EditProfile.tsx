import React, {useEffect} from 'react'
import {createFragmentContainer, graphql} from 'react-relay'
import {EditProfile_viewer} from 'generated/EditProfile_viewer.graphql'
import {Form, Whisper} from 'components'
import {Formik} from 'formik'
import {fonts} from 'theme'
import {UpdateProfileMutation} from 'mutations'
import moment from 'moment'
import {useNavigation} from '@react-navigation/native'
import isEmpty from 'lodash/isEmpty'
import ProgressHUD from '@jesster2k10/rn-progress-hud'
import editProfileValidationSchema from '../validation/editProfile'
import EditProfileImage from './EditProfileImage'

interface EditProfileProps {
  viewer: EditProfile_viewer
}

const {InputRow, SwitchRow, Group, TextRow, DatePickerRow} = Form

const EditProfile = ({viewer}: EditProfileProps) => {
  const [
    updateProfile,
    {loading, error, response},
  ] = UpdateProfileMutation.useCommit()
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
    if (!isEmpty(response?.updateProfile?.errors)) {
      ProgressHUD.show(null, 'error')
    } else if (
      response &&
      response.updateProfile &&
      response.updateProfile.viewer
    ) {
      ProgressHUD.show(null, 'success')
      goBack()
    }
  }, [response])

  return (
    <Formik
      initialValues={viewer}
      onSubmit={updateProfile}
      validationSchema={editProfileValidationSchema}>
      {({setFieldValue, values}) => (
        <Form>
          <Form.ErrorMessages
            messages={response?.updateProfile?.errors?.fullMessages}
          />
          <InputRow name="name" title="Name" />
          <InputRow name="bio" title="Bio" multiline numberOfLines={200} />
          <EditProfileImage />

          <Group title="shop settings" titleStyle={fonts.captionUppercase}>
            <TextRow title="Feed Layout" onPress={console.log} />
            <TextRow title="Policies" onPress={console.log} />
            <InputRow
              name="shopAttributes.currency"
              placeholder="USD"
              title="Selling Currency"
              message="This is the currency used for all your listings, not the one associated with payouts."
            />
            <SwitchRow
              name="shopAttributes.vacationEnabled"
              title="Vacation Enabled"
              message="Prevent customers from purchasing items for your store while you are away"
            />
            {values.shopAttributes?.vacationEnabled && (
              <>
                <InputRow
                  name="shopAttributes.vacationMessage"
                  title="Vacation Message"
                  message="Leave a message for customers while you are on vacation mode"
                  numberOfLines={10}
                />
                <DatePickerRow
                  name="shopAttributes.vacationUntill"
                  title="Vacation Until"
                  message="Keep your store on vacation mode until this date"
                  minDate={moment()
                    .add(1, 'day')
                    .toDate()}
                  maxDate={moment()
                    .add(1, 'year')
                    .toDate()}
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

          <Form.SubmitHeader loading={loading} />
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
      avatarUri: avatar
      bio
      shopAttributes: shop {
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
