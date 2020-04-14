import React, {memo, useCallback, useEffect} from 'react'
import {StyleSheet, ListRenderItemInfo} from 'react-native'
import {PhotoIdentifier} from '@react-native-community/cameraroll'
import {List, Button, Fade} from 'components'
import {metrics} from 'theme'
import isEmpty from 'lodash/isEmpty'
import styled from 'styled-components/native'
import {useDispatch} from 'react-redux'
import PhotoListItem from './PhotoListItem'
import PhotoListLoader from './PhotoListLoader'
import usePhotoPicker from '../hooks/usePhotoPicker'

type Photo = PhotoIdentifier['node']

interface PhotoListProps {
  photos: Photo[]
  loading?: boolean
  error?: Error
  fetchMore?: any
  fetchMoreLoading?: boolean
}

const PhotoList = ({
  photos,
  loading,
  error,
  fetchMore,
  fetchMoreLoading,
}: PhotoListProps) => {
  const {selectedPhotos, config, dismiss, clearSelection} = usePhotoPicker()
  const renderItem = ({item}: ListRenderItemInfo<Photo>) => (
    <PhotoListItem photo={item} />
  )
  const keyExtractor = (item: Photo, index: number) =>
    `${item.image.uri}--${index}`

  useEffect(() => {
    clearSelection()
  }, [])

  return (
    <>
      <List
        data={photos}
        renderItem={renderItem}
        keyExtractor={keyExtractor}
        loading={loading}
        error={error}
        style={styles.list}
        contentContainerStyle={styles.list}
        loadingContainerStyle={styles.list}
        numColumns={4}
        showRefreshControl={false}
        fetchMore={fetchMore}
        fetchMoreLoading={fetchMoreLoading}
        Loader={PhotoListLoader}
        emptyStateMessage="No photos"
      />
      <Overlay pointerEvents="box-none" visible={!isEmpty(selectedPhotos)}>
        <Button theme="ios-blue" onPress={dismiss}>
          {config.actionTitle}{' '}
          {selectedPhotos?.length > 1 && selectedPhotos?.length}
        </Button>
      </Overlay>
    </>
  )
}

const Overlay = styled(Fade)<any>`
  ${StyleSheet.flatten(StyleSheet.absoluteFillObject) as any};
  justify-content: flex-end;
  margin-left: ${({theme}) => theme.containerPadding}px;
  margin-right: ${({theme}) => theme.containerPadding}px;
`

const styles = StyleSheet.create({
  list: {
    minHeight: metrics.screenHeight * 0.5,
  },
})

export default memo(PhotoList)
