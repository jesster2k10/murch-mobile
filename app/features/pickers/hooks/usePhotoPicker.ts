import {useRoute} from '@react-navigation/native'
import {PhotoIdentifier} from '@react-native-community/cameraroll'
import {useCallback} from 'react'
import {useDispatch, useSelector} from 'react-redux'
import actions from '../store/actions'
import selectors from '../store/selectors'

export default function usePhotoPicker() {
  const {params: {key = 'sell', config = {}} = {}} = useRoute<any>()
  const dispatch = useDispatch()
  const selectedPhotos = useSelector(selectors.photoPicker.selection(key))
  const selectPhoto = useCallback(
    (photo: PhotoIdentifier['node']) => {
      dispatch(actions.photoPicker.selectPhoto({key, photo}))
    },
    [dispatch, key],
  )
  const deselectPhoto = useCallback(
    (photo: PhotoIdentifier['node']) => {
      dispatch(actions.photoPicker.removePhoto({key, photo}))
    },
    [dispatch, key],
  )
  const clearSelection = useCallback(
    () => dispatch(actions.photoPicker.clearSelection({key})),
    [dispatch, key],
  )

  return {selectPhoto, deselectPhoto, clearSelection, selectedPhotos, config}
}
