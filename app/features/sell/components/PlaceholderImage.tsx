import React, {useCallback} from 'react'
import styled from 'styled-components/native'
import {Icon, IconButton} from 'components'
import ImagePicker from 'react-native-image-picker'
import ProgressHUD from 'lib/native/ProgressHUD'

const pickerOptions = {
  title: 'Select Image or Video',
  storageOptions: {
    skipBackup: true,
    path: 'images',
  },
}

const PlaceholderImage = () => {
  const showPicker = useCallback(() => {
    ImagePicker.showImagePicker(pickerOptions, response => {
      console.log('Response = ', response)
      if (response.didCancel) {
        console.log('User cancelled image picker')
      } else if (response.error) {
        ProgressHUD.show('Failed to pick image', 'error')
      } else {
        const source = {uri: response.uri}
        console.log(source)
      }
    })
  }, [])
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
