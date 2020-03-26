/* eslint-disable no-param-reassign */
import {createReducer} from '@reduxjs/toolkit'
import actions, {Category} from './actions'
import {REHYDRATE} from 'redux-persist'

interface CategoriesReducerState {
  selected: Record<string, Category[]>
}

const {select, remove, clearSelection} = actions
const initialState: CategoriesReducerState = {
  selected: {
    sell: [],
    createListing: [],
  },
}

const CategoriesReducer = createReducer(initialState, {
  'persist/REHYDRATE': state => {
    state.selected = initialState.selected
  },
  [select.type]: (state, {payload: {category, destination}}) => {
    state.selected[destination]?.push(category)
  },
  [remove.type]: (state, {payload: {category, destination}}) => {
    state.selected[destination] = state.selected[destination]?.filter(
      item => item.id !== category.id,
    )
  },
  [clearSelection.type]: (state, {payload: {destination}}) => {
    state.selected[destination] = []
  },
})

export default CategoriesReducer
