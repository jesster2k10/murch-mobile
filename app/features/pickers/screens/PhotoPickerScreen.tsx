/* eslint-disable react-hooks/exhaustive-deps */
import React, {useState} from 'react'
import styled from 'styled-components/native'
import {BottomCard} from 'components'
import PhotoList from '../components/PhotoList'
import AlbumList from '../components/AlbumList'
import useGallery from '../hooks/useGallery'

interface PhotoPickerScreenProps {}

const PhotoPickerScreen = () => {
  const [albumListVisible, setAlbumListVisible] = useState(false)
  const {
    albums,
    photos,
    loading,
    error,
    fetchMorePhotos,
    fetchMoreLoading,
  } = useGallery()
  console.log(loading, error, photos)
  return (
    <Container>
      <BottomCard
        title="Recent Photos"
        onTitlePress={() => setAlbumListVisible(!albumListVisible)}>
        <AlbumList albums={albums} visible={albumListVisible} />
        <PhotoList
          photos={photos}
          loading={loading}
          error={error}
          fetchMore={fetchMorePhotos}
          fetchMoreLoading={fetchMoreLoading}
        />
      </BottomCard>
    </Container>
  )
}

const Container = styled.View`
  height: ${({theme}) => theme.screenHeight}px;
  justify-content: flex-end;
  background-color: transparent;
`

export default PhotoPickerScreen
