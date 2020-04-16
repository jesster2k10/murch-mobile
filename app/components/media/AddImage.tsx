import React, {useState, useCallback} from 'react'
import {LayoutChangeEvent, TouchableOpacity, Platform} from 'react-native'
import ImagePicker, {
  ImagePickerResponse,
  ImagePickerOptions,
} from 'react-native-image-picker'
import styled, {css} from 'styled-components/native'
import {Small} from 'components/typography'
import FastImage from 'react-native-fast-image'
import ProgressBar from 'react-native-progress/Bar'
import ActionSheet from 'react-native-action-sheet'
import {Icon} from '../layout/Icon'
import {UploadStatus} from '../../services/upload/useUpload'

interface AddImageProps {
  onAdd?: (response: ImagePickerResponse) => void
  onRemove?: () => void
  display?: 'square' | 'rounded'
  pickerOptions?: ImagePickerOptions
  removable?: boolean
  message?: string
  progress?: number
  uploadStatus?: UploadStatus
  uri?: string | null
  onChangeUri?: (uri?: string) => void
  touchable?: boolean
  size?: number
  iconSize?: number
  showFailureText?: boolean
}

const AddImage = ({
  pickerOptions = {},
  onAdd,
  display,
  message,
  progress = 0,
  uploadStatus,
  uri,
  onChangeUri,
  onRemove,
  touchable = true,
  removable = true,
  size,
  iconSize,
  showFailureText = false,
}: AddImageProps) => {
  const [pickerResponse, setPickerResponse] = useState<ImagePickerResponse>()
  const [progressBarWidth, setProgressBarWidth] = useState<number>(null)
  const onLayout = ({
    nativeEvent: {
      layout: {width},
    },
  }: LayoutChangeEvent) => {
    const newWidth = width * 0.8
    if (newWidth !== progressBarWidth) {
      setProgressBarWidth(newWidth)
    }
  }

  const showPicker = useCallback(() => {
    if (!touchable || !onChangeUri) {
      return
    }

    onChangeUri(undefined)
    setPickerResponse(undefined)
    ImagePicker.showImagePicker(
      {
        title: 'Select Image or Video',
        storageOptions: {
          skipBackup: true,
          path: 'images',
        },
        noData: false,
        ...pickerOptions,
      },
      (response) => {
        setPickerResponse(response)
        if (!response.error && !response.didCancel) {
          onChangeUri(response.uri)
          if (onAdd) {
            onAdd(response)
          }
        }
      },
    )
  }, [onAdd, onChangeUri, pickerOptions, touchable])

  const retry = () => {
    if (onAdd && pickerResponse) {
      onAdd(pickerResponse)
    }
  }

  const showRemoveActionSheet = () => {
    ActionSheet.showActionSheetWithOptions(
      {
        options:
          Platform.OS === 'ios' ? ['Remove Image', 'Cancel'] : ['Remove Image'],
        cancelButtonIndex: 1,
        destructiveButtonIndex: 0,
      },
      (index) => {
        if (index === 0 && onChangeUri) {
          onChangeUri(undefined)
          if (onRemove) {
            onRemove()
          }
        }
      },
    )
  }

  return (
    <Container onLayout={onLayout} size={size}>
      {uploadStatus === 'uploading' && (
        <OverlayContainer imageDisplay={display} activeOpacity={0}>
          <ProgressBar
            progress={progress}
            color="white"
            width={progressBarWidth}
          />
        </OverlayContainer>
      )}
      {uploadStatus === 'failure' && uri && (
        <OverlayContainer imageDisplay={display} onPress={retry}>
          <Icon icon="ios-refresh" color="white" />
          {showFailureText && <Retry>Upload Failed</Retry>}
        </OverlayContainer>
      )}
      {uri && touchable && removable ? (
        <TouchableOpacity onPress={showRemoveActionSheet} activeOpacity={0.8}>
          <Image source={{uri}} imageDisplay={display} size={size} />
        </TouchableOpacity>
      ) : (
        <Placeholder
          activeOpacity={touchable ? 0.8 : 1}
          onPress={showPicker}
          imageDisplay={display}>
          {uploadStatus !== 'uploading' && (
            <AddIcon type="md" icon="add-a-photo" size={iconSize} />
          )}
          <Message>{message}</Message>
        </Placeholder>
      )}
    </Container>
  )
}

const rounded = css<any>`
  ${({imageDisplay}) =>
    imageDisplay === 'rounded' &&
    css`
      border-radius: 1000px;
    `}
`

const Container = styled.View<{size?: number}>`
  height: ${({theme}) => theme.screenWidth * 0.3}px;
  ${({size}) =>
    size
      ? css`
          width: ${size}px;
          height: ${size}px;
        `
      : css`
          aspect-ratio: 1;
        `}
  margin-left: 5px;
  margin-right: 5px;
  margin-bottom: 10px;
`

const Placeholder = styled.TouchableOpacity<any>`
  width: 100%;
  height: 100%;
  border: 1px dashed ${({theme}) => theme.lightgray};
  align-items: center;
  justify-content: center;
  ${rounded}
`

const Image = styled(FastImage)<any>`
  align-items: center;
  justify-content: center;
  ${rounded}
  ${({size}) =>
    size
      ? css`
          width: ${size}px;
          height: ${size}px;
        `
      : css`
          height: ${({theme}) => theme.screenWidth * 0.3}px;
          aspect-ratio: 1;
        `}
`

const OverlayContainer = styled.TouchableOpacity<any>`
  position: absolute;
  width: 100%;
  top: 0;
  bottom: 0;
  justify-content: center;
  align-items: center;
  background-color: rgba(0, 0, 0, 0.5);
  z-index: 1000;
  ${rounded};
`

const AddIcon = styled(Icon)`
  color: lightgray;
  ${({size, theme}) =>
    size
      ? css`
          font-size: ${theme.rfs(size)};
        `
      : ''}
`

const Message = styled(Small)`
  color: grey;
  margin-top: -5;
  position: absolute;
  bottom: -30;
`

const Retry = styled(Small)`
  color: white;
`

const Remove = styled.View`
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  align-items: flex-end;
`

const RemoveIcon = styled(Icon)<any>`
  color: ${({theme}) => theme.dangerDark};
  font-size: ${({theme}) => theme.rfs(12)}px;
`

export default AddImage
