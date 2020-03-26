import React from 'react'
import {Album, PhotoIdentifier} from '@react-native-community/cameraroll'
import {List, Fade} from 'components'
import isEmpty from 'lodash/isEmpty'
import {StyleSheet} from 'react-native'
import AlbumListItem from './AlbumListItem'

type AlbumWithThumbnail = Album & {
  thumbnail: PhotoIdentifier['node']
}

interface AlbumListProps {
  albums: AlbumWithThumbnail[]
  visible?: boolean
}

const AlbumList = ({albums, visible}: AlbumListProps) => {
  if (isEmpty(albums)) return null
  return (
    <Fade style={styles.container} visible={visible} direction="up">
      <List
        data={albums}
        renderItem={({item}) => <AlbumListItem album={item} />}
        keyExtractor={album => album.title}
      />
    </Fade>
  )
}

const styles = StyleSheet.create({
  container: {
    ...StyleSheet.absoluteFillObject,
    zIndex: 1000,
    backgroundColor: 'white',
  },
  list: {
    flex: 1,
  },
})

export default AlbumList
