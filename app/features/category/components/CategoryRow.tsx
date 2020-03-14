import React, {useCallback} from 'react'
import {TextRow, CheckRow, Whisper} from 'components'
import {CategoriesActions} from 'navigation/actions'
import {useDispatch, useSelector} from 'react-redux'
import {useRoute} from '@react-navigation/native'
import actions from '../store/actions'
import selectors from '../store/selectors'

interface CategoryRowProps {
  category: {
    id: string
    name: string
    hasSubcategories?: boolean
  }
}

const MAX_CATEGORIES = 6
const CategoryRow = ({category}: CategoryRowProps) => {
  const dispatch = useDispatch()
  // @ts-ignore
  const {params: {destination = 'sell'} = {}} = useRoute()
  const value = useSelector(selectors.isSelected(category, destination))
  const selected = useSelector(selectors.selected)
  const selectCategory = useCallback(
    checked => {
      const hasReachedMax = selected.length + 1 > MAX_CATEGORIES
      if (checked && hasReachedMax) {
        Whisper.whistle("You've added the maximum categories", {
          theme: 'error',
          duration: 'short',
        })
        return
      }

      if (checked) {
        dispatch(actions.select({category, destination}))
      } else {
        dispatch(actions.remove({category, destination}))
      }
    },
    [category, dispatch, selected.length, destination],
  )

  if (category.hasSubcategories) {
    return (
      <TextRow
        title={category.name}
        onPress={() => CategoriesActions.goToCategory(category, destination)}
      />
    )
  }

  return (
    <CheckRow title={category.name} onChange={selectCategory} value={value} />
  )
}

export default CategoryRow
