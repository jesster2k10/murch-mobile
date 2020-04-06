/* eslint-disable no-param-reassign */
import {createReducer} from '@reduxjs/toolkit'
import uniq from 'lodash/uniq'
import {normalize, schema} from 'normalizr'
import actions from '../actions/categories'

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

export type Category = Omit<ApiCategory, 'subcategories'> & {
  subcategories: number[]
}

interface CategoriesReducerState {
  selected: Record<string, number[]>
  categories: Record<number, ApiCategory>
}

const {select, remove, clearSelection, fetch} = actions

const initialState: CategoriesReducerState = {
  selected: {
    sell: [],
    createListing: [],
  },
  categories: {},
}

const CategoriesReducer = createReducer(initialState, {
  'persist/REHYDRATE': (state, {payload}) => {
    state.selected = initialState.selected
    state.categories = {}
  },
  [select.type]: (state, {payload: {category, destination}}) => {
    const selection = state.selected[destination] || []
    state.selected[destination] = uniq(selection.concat(category.id))
  },
  [remove.type]: (state, {payload: {destination, category}}) => {
    const selection = state.selected[destination] || []
    state.selected[destination] = selection.filter(id => id !== category.id)
  },
  [clearSelection.type]: (state, {payload: {destination}}) => {
    state.selected[destination] = []
  },
  [fetch.success.type]: (state, {payload}) => {
    console.log(payload)
    const category = new schema.Entity('categories')
    const categoriesList = new schema.Array(category)
    category.define({subcategories: categoriesList})

    const {
      entities: {categories},
    } = normalize(payload, new schema.Array(category))
    state.categories = categories
  },
})

export default CategoriesReducer
