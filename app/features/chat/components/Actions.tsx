import React from 'react'
import {IconButton} from 'components'
import {PickerActions} from 'navigation/actions'
import styled from 'styled-components/native'

const Actions = () => {
  const openImagePicker = () => {
    PickerActions.openPhotoPicker('inbox', {
      actionTitle: 'Send',
      maxItems: 4,
    })
  }

  return (
    <Container>
      <PhotoButton icon="image" type="feather" onPress={openImagePicker} />
    </Container>
  )
}

export const renderActions = () => <Actions />

const Container = styled.View`
  padding-top: 5.5px;
  margin-right: -5px;
`

const PhotoButton = styled(IconButton)``
