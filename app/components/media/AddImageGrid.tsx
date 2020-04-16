import React from 'react'
import styled from 'styled-components/native'
import {
  ImagePickerOptions,
  ImagePickerResponse,
} from 'react-native-image-picker'
import {ScrollView} from 'react-native-gesture-handler'
import {UploadStatus} from '../../services/upload/useUpload'
import AddImage from './AddImage'

type AddImageGridProps = {
  count?: number
  onChangeUri?: (index: number, uri?: string) => void
  uriExtractor?: (index: number) => string | undefined
  pickerOptions?: ImagePickerOptions
  removable?: boolean
  onAdd?: (index: number, response: ImagePickerResponse) => void
  onRemove?: (index: number) => void
  progress?: (index: number) => number
  uploadStatus?: (index: number) => UploadStatus
  touchable?: boolean
  display?: 'grid' | 'carousel'
  itemSize?: number
  iconSize?: number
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
  touchable = true,
  display = 'grid',
  itemSize,
  iconSize,
}: AddImageGridProps) => {
  const items = [...Array(count).keys()]
  const renderItems = () => {
    return items.map((key, index) => (
      <AddImage
        key={key}
        onChangeUri={(uri) => onChangeUri && onChangeUri(index, uri)}
        uri={uriExtractor && uriExtractor(index)}
        pickerOptions={pickerOptions}
        progress={progress && progress(index)}
        uploadStatus={uploadStatus ? uploadStatus(index) : 'idle'}
        onAdd={(response) => onAdd && onAdd(index, response)}
        onRemove={() => onRemove && onRemove(index)}
        touchable={touchable}
        size={itemSize}
        iconSize={iconSize}
      />
    ))
  }

  if (display === 'grid') {
    return <Grid>{renderItems()}</Grid>
  }

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false}>
      {renderItems()}
    </ScrollView>
  )
}

const Grid = styled.View`
  flex-direction: row;
  flex-wrap: wrap;
  justify-content: center;
  margin-top: 15px;
`

export default AddImageGrid
