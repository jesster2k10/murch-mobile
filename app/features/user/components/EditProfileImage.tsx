import React, {useEffect} from 'react'
import {StyleSheet} from 'react-native'
import {Form, AddImage} from 'components'
import {useFormikContext} from 'formik'
import {useTheme} from 'styled-components'
import {EditProfile_viewer} from 'generated/EditProfile_viewer.graphql'
import {useUpload} from '../../../services'

interface EditProfileImageProps {}

const EditProfileImage = () => {
  const [uploadAvatar, {data, status, progress}] = useUpload()
  const {fontStyles: fonts} = useTheme()
  const {setFieldValue, values} = useFormikContext<EditProfile_viewer>()
  useEffect(() => {
    if (data?.signedId) {
      setFieldValue('avatarBlobId', data.signedId)
    }
  }, [data])

  return (
    <Form.Group
      title="Profile Image"
      titleStyle={fonts.input}
      childrenStyle={styles.profileImage}>
      <AddImage
        display="rounded"
        pickerOptions={{title: 'Select a photo'}}
        onAdd={uploadAvatar}
        progress={progress}
        uploadStatus={status}
        uri={values.avatar?.url}
        onChangeUri={(uri) => setFieldValue('avatar', {url: uri})}
        onRemove={() => setFieldValue('avatarBlobId', undefined)}
      />
    </Form.Group>
  )
}

const styles = StyleSheet.create({
  profileImage: {
    marginTop: 10,
    marginLeft: 10,
  },
})

export default EditProfileImage
