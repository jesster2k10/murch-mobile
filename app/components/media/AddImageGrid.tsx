import React from 'react'
import styled from 'styled-components/native'
import {
  ImagePickerOptions,
  ImagePickerResponse,
} from 'react-native-image-picker'
import {UploadStatus} from '../../services/upload/useUpload'
import AddImage from './AddImage'

type AddImageGridProps = {
  count?: number
  onChangeUri: (uri: string | undefined, index: number) => void
  uriExtractor: (index: number) => string | undefined
  pickerOptions?: ImagePickerOptions
  removable?: boolean
  onAdd?: (response: ImagePickerResponse, index: number) => void
  onRemove?: (index: number) => void
  progress?: (index: number) => number
  uploadStatus?: (index: number) => UploadStatus
}

const AddImageGrid = ({
  count = 6,
  uriExtractor,
  onChangeUri,
  pickerOptions,
  progress,
  uploadStatus,
  onAdd,
  onRemove,
}: AddImageGridProps) => {
  const items = [...Array(count).keys()]
  return (
    <Grid>
      {items.map((key, index) => (
        <AddImage
          key={key}
          onChangeUri={uri => onChangeUri(uri, index)}
          uri={uriExtractor(index)}
          pickerOptions={pickerOptions}
          progress={progress && progress(index)}
          uploadStatus={uploadStatus ? uploadStatus(index) : 'idle'}
          onAdd={response => onAdd && onAdd(response, index)}
          onRemove={() => onRemove && onRemove(index)}
        />
      ))}
    </Grid>
  )
}

const Grid = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 15px;
`

export default AddImageGrid
