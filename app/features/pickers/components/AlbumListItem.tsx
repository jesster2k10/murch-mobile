import React from 'react'
import {Album, PhotoIdentifier} from '@react-native-community/cameraroll'
import {Row, Small} from 'components'
import {StyleSheet} from 'react-native'

interface AlbumListItemProps {
  album: Album & {thumbnail: PhotoIdentifier['node']}
}

const AlbumListItem = ({album}: AlbumListItemProps) => {
  const uri = album?.thumbnail?.image?.uri
  return (
    <Row
      title={album.title}
      imageStyle={styles.image}
      style={styles.row}
      containerStyle={styles.container}
      titleStyle={styles.title}
      aside={<Small>{album.count}</Small>}
      image={uri}
    />
  )
}

const styles = StyleSheet.create({
  image: {
    height: 35,
    width: 35,
  },
  container: {
    height: 35,
  },
  row: {
    height: 35,
    paddingLeft: 10,
    paddingRight: 10,
  },
  title: {
    marginLeft: 8,
  },
})

export default AlbumListItem
