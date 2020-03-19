import React, {useEffect} from 'react'
import {StyleSheet} from 'react-native'
import {Form, AddImage, Whisper} from 'components'
import {fonts, themeStyles, metrics} from 'theme'
import {useFormikContext} from 'formik'
import {useUpload} from '../../../services'
import {OnboardingForm} from '../form/schema'

const Customize = () => {
  const [uploadAvatar, {data, status, progress, error}] = useUpload()
  const {setFieldValue, values, errors} = useFormikContext<OnboardingForm>()
  useEffect(() => {
    if (data?.signedId) {
      setFieldValue('avatarBlobId', data.signedId)
    }
  }, [data])

  return (
    <Form style={styles.container}>
      <Form.Group
        title="1. Name your shop"
        titleStyle={styles.title}
        messageStyle={styles.message}
        message="Choose a memorable name that reflects your style">
        <Form.InputRow
          name="name"
          title="Name"
          placeholder="Enter your shop name"
          message="Your shop name will appear on your profile and next to all your listings."
        />
      </Form.Group>
      <Form.Group
        title="2. Add A Photo"
        message="Show off your brand & your personal unique style"
        error={errors.avatarBlobId && 'This field is required'}
        titleStyle={styles.title}
        messageStyle={styles.message}
        childrenStyle={styles.addPhotoChildren}>
        <AddImage
          display="rounded"
          pickerOptions={{title: 'Select a photo'}}
          onAdd={uploadAvatar}
          progress={progress}
          uploadStatus={status}
          uri={values.avatarUri}
          onChangeUri={uri => setFieldValue('avatarUri', uri)}
          onRemove={() => setFieldValue('avatarBlobId', undefined)}
        />
      </Form.Group>
      <Form.Group
        title="3. Customize Preferences"
        message="All settings can be changed later on"
        titleStyle={styles.title}
        messageStyle={styles.message}>
        <Form.InputRow
          name="bio"
          title="Bio"
          placeholder="Enter your bio"
          message="A short description about your store for potential customers"
          multiline
        />
        <Form.SwitchRow
          name="shopAttributes.enabledOffers"
          title="Accept Offers"
          message="Control whether customers can send you custom private offers on your listing"
          small
        />
        <Form.SwitchRow
          name="shopAttributes.enabledNotifications"
          title="Enable Notifications"
          message="Receive push notifications when you make a sale, direct message & more"
          small
        />
        <Form.SwitchRow
          name="shopAttributes.enabledComments"
          title="Allow Comments"
          small
        />
      </Form.Group>
    </Form>
  )
}

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
  },
  title: {
    ...fonts.medium,
    marginBottom: -5,
  },
  message: {
    ...fonts.small,
    marginBottom: 15,
  },
  addPhotoChildren: {
    paddingLeft: metrics.containerPadding - 3,
  },
  bordered: {
    ...themeStyles.borderTop,
  },
})

export default Customize
