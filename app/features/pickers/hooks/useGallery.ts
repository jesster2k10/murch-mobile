import {useState, useEffect} from 'react'
import CameraRoll, {
  PhotoIdentifier,
  PhotoIdentifiersPage,
} from '@react-native-community/cameraroll'
import {useRoute} from '@react-navigation/native'

type Photo = PhotoIdentifier['node']
type PageInfo = PhotoIdentifiersPage['page_info']

export default function useGallery() {
  const {params: {assetType = 'Photos'} = {}} = useRoute<any>()
  const [loading, setLoading] = useState(false)
  const [fetchMoreLoading, setFetchMoreLoading] = useState(false)
  const [photos, setPhotos] = useState<Photo[]>([])
  const [albums, setAlbums] = useState<any>([])
  const [error, setError] = useState<Error | undefined>(undefined)
  const [pageInfo, setPageInfo] = useState<PageInfo | undefined>()

  const fetchPhotos = async () => {
    setLoading(true)
    try {
      const {edges, page_info} = await CameraRoll.getPhotos({
        first: 50,
        assetType: 'All',
        groupTypes: 'All',
      })
      setPhotos(edges.map(edge => edge.node))
      setPageInfo(page_info)
    } catch (err) {
      setError(err)
    } finally {
      setLoading(false)
    }
  }

  const fetchMorePhotos = async () => {
    if (!pageInfo?.has_next_page) return
    setFetchMoreLoading(true)
    try {
      const {edges, page_info} = await CameraRoll.getPhotos({
        first: 50,
        after: pageInfo?.end_cursor,
        assetType: 'All',
        groupTypes: 'All',
      })
      const newPhotos = edges.map(edge => edge.node)
      setPhotos(oldPhotos => [...oldPhotos, ...newPhotos])
      setPageInfo(page_info)
    } catch (error) {
      console.log('[photo picker] failed to fetch more', error)
    } finally {
      setFetchMoreLoading(false)
    }
  }

  const fetchAlbums = async () => {
    try {
      const albums = await CameraRoll.getAlbums({})
      const albumsWithThumbnails = await Promise.all(
        albums.map(async album => {
          const {edges} = await CameraRoll.getPhotos({
            first: 1,
            groupTypes: 'Album',
            groupName: album.title,
          })
          return {
            ...album,
            thumbnail: edges[0]?.node,
          }
        }),
      )
      setAlbums(albumsWithThumbnails)
    } catch (err) {
      console.log('[photo picker screen] failed to fetch albums', err)
    }
  }

  useEffect(() => {
    fetchPhotos()
    // fetchAlbums()
  }, [])

  return {
    loading,
    albums,
    error,
    photos,
    fetchMoreLoading,
    fetchMorePhotos,
  }
}
