import {useRoute} from '@react-navigation/native'
import {useDispatch, useSelector} from 'react-redux'
import {useCallback, useEffect} from 'react'
import actions, {Destination} from '../redux/actions/categories'
import selectors from '../redux/selectors/categories'

export default function useCategories({
  level = 2,
  destination,
}: {
  level?: number
  destination?: Destination
} = {}) {
  const dispatch = useDispatch()
  const {
    params: {destination: paramsDestination = destination} = {},
  } = useRoute<any>()
  const categories = useSelector(selectors.parentCategories)
  const loading = useSelector(selectors.fetch.loading)
  const selection = useSelector(selectors.selected(paramsDestination))

  const fetchCategories = useCallback(
    () => dispatch(actions.fetch.request({level})),
    [dispatch],
  )

  useEffect(() => {
    fetchCategories()
  }, [])

  return {
    categories,
    loading,
    selection,
  }
}
