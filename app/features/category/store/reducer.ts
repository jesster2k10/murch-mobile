/* eslint-disable no-param-reassign */
import {createReducer} from '@reduxjs/toolkit'
import actions from './actions'

export interface ApiCategory {
  id: string
  handle: string
  name: string
  subcategories?: ApiCategory[]
  icon_name?: string
  icon_type?: any
  parent_category_id?: string
  nested_name?: string
}

interface CategoriesReducerState {
  selected: Record<string, ApiCategory | undefined>
  categories: ApiCategory[]
}

const {select, remove, clearSelection, fetch} = actions
const initialState: CategoriesReducerState = {
  selected: {
    sell: undefined,
    createListing: undefined,
  },
  categories: [],
}

const CategoriesReducer = createReducer(initialState, {
  'persist/REHYDRATE': (state, {payload}) => {
    state.selected = initialState.selected
    state.categories = payload?.categories?.categories || []
  },
  [select.type]: (state, {payload: {category, destination}}) => {
    state.selected[destination] = category
  },
  [remove.type]: (state, {payload: {destination}}) => {
    state.selected[destination] = undefined
  },
  [clearSelection.type]: (state, {payload: {destination}}) => {
    state.selected[destination] = undefined
  },
  [fetch.success.type]: (state, {payload}) => {
    state.categories = payload
  },
})

export default CategoriesReducer
