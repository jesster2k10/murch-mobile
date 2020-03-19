/* eslint-disable no-param-reassign */
import {createReducer} from '@reduxjs/toolkit'
import {initialValues} from '../form/schema'
import actions from './actions'

const initialState = {
  form: {
    values: initialValues,
    page: 0,
  },
}

const OnBoardingReducer = createReducer(initialState, {
  [actions.setValues.type]: (state, {payload}) => {
    state.form.values = payload
  },
  [actions.setPage.type]: (state, {payload}) => {
    state.form.page = payload
  },
})

export default OnBoardingReducer
