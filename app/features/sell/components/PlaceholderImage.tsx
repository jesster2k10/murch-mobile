import React, {useCallback, useState} from 'react'
import styled from 'styled-components/native'
import {TouchableOpacity, Platform} from 'react-native'
import {Icon} from 'components'
import ImagePicker from 'react-native-image-picker'
import ProgressHUD from '@jesster2k10/rn-progress-hud'
import ActionSheet from 'react-native-action-sheet'

const pickerOptions = {
  title: 'Select Image or Video',
  storageOptions: {
    skipBackup: true,
    path: 'images',
  },
}

const PlaceholderImage = () => {
  const [uri, setUri] = useState<string | undefined>(undefined)
  const showPicker = useCallback(() => {
    ImagePicker.showImagePicker(pickerOptions, (response) => {
      if (response.error) {
        ProgressHUD.show('Failed to pick image', 'error')
      } else {
        setUri(response.uri)
      }
    })
  }, [])

  if (uri) {
    const showRemove = () => {
      ActionSheet.showActionSheetWithOptions(
        {
          options:
            Platform.OS === 'ios'
              ? ['Remove Image', 'Cancel']
              : ['Remove Image'],
          destructiveButtonIndex: 0,
          cancelButtonIndex: 1,
        },
        (index) => {
          if (index !== 0) return
          setUri(undefined)
        },
      )
    }
    return (
      <TouchableOpacity activeOpacity={0.8} onPress={showRemove}>
        <Image source={{uri}} />
      </TouchableOpacity>
    )
  }

  return (
    <Placeholder activeOpacity={0.8} onPress={showPicker}>
      <AddIcon type="md" icon="add-a-photo" />
      {false && (
        <Remove>
          <RemoveIcon type="entypo" icon="circle-with-minus" />
        </Remove>
      )}
    </Placeholder>
  )
}

const Placeholder = styled.TouchableOpacity`
  height: ${({theme}) => theme.screenWidth * 0.3}px;
  aspect-ratio: 1;
  border: 1px dashed ${({theme}) => theme.lightgray};
  margin-left: 5px;
  margin-right: 5px;
  margin-bottom: 10px;
  align-items: center;
  justify-content: center;
`

const Image = styled.Image`
  height: ${({theme}) => theme.screenWidth * 0.3}px;
  aspect-ratio: 1;
  margin-left: 5px;
  margin-right: 5px;
  margin-bottom: 10px;
  align-items: center;
  justify-content: center;
`

const AddIcon = styled(Icon)`
  color: lightgray;
`

const Remove = styled.View`
  position: absolute;
  left: -8;
  right: 0;
  top: -10;
  bottom: 0;
  align-items: flex-start;
`

const RemoveIcon = styled(Icon)`
  color: ${({theme}) => theme.dangerDark};
  font-size: ${({theme}) => theme.rfs(12)};
`

export default PlaceholderImage
