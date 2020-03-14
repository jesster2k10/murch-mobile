/* eslint-disable no-param-reassign */
import {createReducer} from '@reduxjs/toolkit'
import uniqBy from 'lodash/uniqBy'
import {initialValues, SellForm} from '../forms/schema'
import actions from './actions'
import {Category} from '../../category/store/actions'

interface FormReducerState {
  form: SellForm
  categories: Category[]
}

const initialState: FormReducerState = {
  form: initialValues,
  categories: [],
}

const {
  setFormValues,
  discardFormValues,
  selectCategory,
  removeCategory,
} = actions

const SellReducer = createReducer(initialState, {
  'persist/REHYDRATE': state => {
    state.form = initialValues
    state.categories = []
  },
  [setFormValues.type]: (state, action) => {
    state.form = action.payload
  },
  [discardFormValues.type]: state => {
    state.form = initialValues
  },
  [selectCategory.type]: (state, action) => {
    state.categories.push(action.payload)
    state.categories = uniqBy(state.categories, item => item.id)
  },
  [removeCategory.type]: (state, {payload}) => {
    state.categories = state.categories.filter(item => item.id !== payload.id)
  },
})

export default SellReducer
