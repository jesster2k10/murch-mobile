import React, {useEffect} from 'react'
import {Form, AddImageGrid} from 'components'
import styled from 'styled-components/native'
import {useFormikContext} from 'formik'
import {EditListingForm} from '../forms/edit'

const EditListingPhotos = () => {
  const {values} = useFormikContext<EditListingForm>()
  const onChangePhotoUri = (uri?: string, index: number) => {}
  return (
    <Group
      title="Photos"
      message="Add as many as you can so buyers can see every detail">
      <AddImageGrid
        onChangeUri={onChangePhotoUri}
        uriExtractor={index => values.mediaUris[index]}
      />
    </Group>
  )
}

const Group = styled(Form.Group)`
  ${({theme}) => theme.borderTop};
  ${({theme}) => theme.borderBottom};
`

export default EditListingPhotos
