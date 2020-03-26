import React, {memo} from 'react'
import {StyleSheet, ListRenderItemInfo} from 'react-native'
import {PhotoIdentifier} from '@react-native-community/cameraroll'
import {List, Button, Fade} from 'components'
import {metrics} from 'theme'
import PhotoListItem from './PhotoListItem'
import PhotoListLoader from './PhotoListLoader'
import usePhotoPicker from '../hooks/usePhotoPicker'
import isEmpty from 'lodash/isEmpty'
import styled from 'styled-components/native'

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
  const {selectedPhotos} = usePhotoPicker()
  const renderItem = ({item}: ListRenderItemInfo<Photo>) => (
    <PhotoListItem photo={item} />
  )
  const keyExtractor = (item: Photo, index: number) =>
    `${item.image.uri}--${index}`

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
      />
      <Overlay pointerEvents="box-none" visible={!isEmpty(selectedPhotos)}>
        <Button theme="ios-blue" size="default">
          Select
        </Button>
      </Overlay>
    </>
  )
}

const Overlay = styled(Fade)`
  ${StyleSheet.flatten(StyleSheet.absoluteFillObject) as any};
  margin-left: 15px;
  margin-right: 15px;
  justify-content: flex-end;
`

const styles = StyleSheet.create({
  list: {
    minHeight: metrics.screenHeight * 0.5,
  },
})

export default memo(PhotoList)
