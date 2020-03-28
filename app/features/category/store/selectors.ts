import {State} from 'reducers'
import {Destination} from './actions'
import UiSelectors from '../../../selectors/ui'
import {createSelector} from '@reduxjs/toolkit'
import {ApiCategory} from './reducer'
import omit from 'lodash/omit'

const categoriesSelector = (state: State) => state.categories.categories || []
const flattenedCategories = createSelector(categoriesSelector, categories =>
  categories.reduce<ApiCategory[]>((initial, current) => {
    const nestedSubcategories = current.subcategories?.reduce<ApiCategory[]>(
      (nInitial, nCurrent) =>
        nInitial.concat(nCurrent).concat(nCurrent.subcategories || []),
      [],
    )
    return initial.concat(current).concat(nestedSubcategories)
  }, []),
)

export default {
  categories: categoriesSelector,
  flattenedCategories,
  isSelected: (category: any, destination: Destination) => (state: State) => {
    return state.categories.selected[destination]?.id === category.id
  },
  selected: (destination: Destination) => (state: State) =>
    state.categories.selected[destination],
  fetch: {
    loading: UiSelectors.loading('fetchCategories'),
    error: UiSelectors.error('fetchCategories'),
  },
}
