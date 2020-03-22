import React, {useEffect} from 'react'
import {useMultiUpload} from 'services'
import {AddImageGrid} from 'components'
import {useFormikContext} from 'formik'
import {insert} from 'utils/array'
import {CreateListingForm} from '../../forms/create'
import Section from '../misc/Section'
import uniqBy from 'lodash/uniqBy'

const CreateListingPhotos = () => {
  const [uploadPhoto, {progress, status, data}] = useMultiUpload(6)
  const {setFieldValue, values} = useFormikContext<CreateListingForm>()

  const onChangeUri = (position: number, uri?: string) => {
    setFieldValue('mediaUri', {
      ...values.mediaUri,
      [position]: uri,
    })
  }

  const handleRemove = (position: number) => {
    const media = values.media.filter(item => item.position !== position)
    setFieldValue('media', media)
  }

  useEffect(() => {
    if (data) {
      Object.entries(data).forEach(([position, response]) => {
        const blobId = response?.signedId
        if (!blobId) return
        setFieldValue(
          'media',
          uniqBy(
            [
              ...values.media,
              {
                position: Number(position),
                blobId,
              },
            ],
            item => item.blobId,
          ),
        )
      })
    }
  }, [data])

  console.log(values)

  return (
    <Section
      title="Photos"
      message="Add as many as you can so buyers can see every detail">
      <AddImageGrid
        onAdd={uploadPhoto}
        progress={index => progress[index]}
        uploadStatus={index => status[index]}
        onChangeUri={onChangeUri}
        onRemove={handleRemove}
        uriExtractor={index => values.mediaUri[index]}
      />
    </Section>
  )
}

export default CreateListingPhotos
