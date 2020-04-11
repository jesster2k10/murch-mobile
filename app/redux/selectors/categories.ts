import {State} from 'reducers'
import {createSelector} from '@reduxjs/toolkit'
import isEmpty from 'lodash/isEmpty'
import {Destination} from '../actions'
import UiSelectors from './ui'
import {Category} from '../reducers/categories'

const categoriesSelector = (state: State) => {
  return Object.values(state.categories.categories)
}

const parentCategoriesSelector = createSelector(
  (state: State) => state.categories.categories,
  categories => {
    const mapper = (category: Category) => ({
      ...category,
      subcategories: category.subcategories?.map(i => categories[i]),
    })
    const data = Object.values(categories)
      .filter(item => !item.parent_category_id)
      .map(category => ({
        ...category,
        subcategories: category.subcategories
          ?.map(i => categories[i])
          ?.map(mapper),
      }))
    return data
  },
)

export default {
  categories: categoriesSelector,
  parentCategories: parentCategoriesSelector,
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
