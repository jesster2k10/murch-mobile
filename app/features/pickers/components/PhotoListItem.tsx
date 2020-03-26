import React, {memo} from 'react'
import {Icon, Small} from 'components'
import {TouchableWithoutFeedback} from 'react-native'
import {PhotoIdentifier} from '@react-native-community/cameraroll'
import {padLeft} from 'utils/strings'
import styled, {css} from 'styled-components/native'
import isEmpty from 'lodash/isEmpty'
import usePhotoPicker from '../hooks/usePhotoPicker'

interface PhotoListItemProps {
  photo: PhotoIdentifier['node']
}

const PhotoListItem = ({photo}: PhotoListItemProps) => {
  const duration = photo?.image?.playableDuration
  const minutes = duration && Math.floor(duration / 60)
  const seconds = duration && Math.floor(duration - minutes * 60)
  const {selectedPhotos, selectPhoto, deselectPhoto} = usePhotoPicker()
  const selectedPhoto = selectedPhotos?.find(
    item =>
      item.image.uri === photo.image.uri &&
      item.image.filename === photo.image.filename,
  )
  const isSelected = !isEmpty(selectedPhoto)
  const handlePress = () => {
    if (isSelected) {
      deselectPhoto(photo)
    } else {
      selectPhoto(photo)
    }
  }

  return (
    <TouchableWithoutFeedback onPress={handlePress}>
      <Square>
        <Overlay>
          <SelectButton selected={isSelected}>
            {isSelected && <Check type="feather" icon="check" />}
          </SelectButton>
          {photo.type === 'video' && (
            <VideoDurationContainer>
              <VideoDuration>
                {padLeft(minutes, '0', 2)}:{padLeft(seconds, '0', 2)}
              </VideoDuration>
            </VideoDurationContainer>
          )}
        </Overlay>
        <Image source={{uri: photo.image.uri}} />
      </Square>
    </TouchableWithoutFeedback>
  )
}

const Square = styled.View`
  width: ${({theme}) => theme.screenWidth / 4}px;
  height: ${({theme}) => theme.screenWidth / 4}px;
  margin-right: 1.2px;
  margin-bottom: 1.2px;
`

const Image = styled.Image`
  width: 100%;
  height: 100%;
`

const Overlay = styled.View`
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  z-index: 10000;
  align-items: flex-end;
  margin: 5px;
`

const SelectButton = styled.View<{selected?: boolean}>`
  width: 20px;
  height: 20px;
  border-radius: 10px;
  align-items: center;
  justify-content: center;
  background-color: rgba(169, 169, 169, 0.8);
  border: 1px solid white;
  ${({selected, theme}) =>
    selected &&
    css`
      background-color: ${theme.iosblue};
    `}
`

const Check = styled(Icon)`
  font-size: 12px;
  color: white;
`

const VideoDurationContainer = styled.View`
  flex: 1;
  justify-content: flex-end;
`

const VideoDuration = styled(Small)`
  color: white;
`

export default memo(PhotoListItem)
