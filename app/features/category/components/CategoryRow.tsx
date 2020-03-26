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

const CategoryRow = ({category}: CategoryRowProps) => {
  const dispatch = useDispatch()
  // @ts-ignore
  const {params: {destination = '', maxCategories = 6} = {}} = useRoute()
  const value = useSelector(selectors.isSelected(category, destination))
  const selected = useSelector(selectors.selected(destination))
  const selectCategory = useCallback(
    checked => {
      const hasReachedMax = selected.length + 1 > maxCategories
      const singleSelect = maxCategories === 1
      if (checked && singleSelect && selected.length + 1 > 1) {
        return null
      }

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
    [category, dispatch, selected, destination, maxCategories],
  )

  if (category.hasSubcategories) {
    return (
      <TextRow
        title={category.name}
        onPress={() =>
          CategoriesActions.goToCategory(category, destination, maxCategories)
        }
      />
    )
  }

  return (
    <CheckRow title={category.name} onChange={selectCategory} value={value} />
  )
}

export default CategoryRow
