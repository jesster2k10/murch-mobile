/* eslint-disable no-param-reassign */
import {createReducer} from '@reduxjs/toolkit'
import {CountryWithFlag} from '../static/countries'
import actions from './actions'

type PickersReducerState = {
  country: Record<string, CountryWithFlag[]>
}

const initialState: PickersReducerState = {
  country: {},
}

const {
  countryPicker: {
    selectCountry,
    removeCountry,
    clearSelection,
    selectCountries,
  },
} = actions

const PickersReducer = createReducer(initialState, {
  [selectCountry.type]: (state, {payload: {key, country}}) => {
    const selection = state.country[key] || []
    state.country[key] = selection.concat(country)
  },
  [removeCountry.type]: (state, {payload: {key, country}}) => {
    const selection = state.country[key] || []
    state.country[key] = selection.filter(item => item.code !== country.code)
  },
  [clearSelection.type]: (state, {payload: {key}}) => {
    state.country[key] = []
  },
  [selectCountries.type]: (state, {payload: {key, countries}}) => {
    const selection = state.country[key] || []
    state.country[key] = selection.concat(countries)
  },
})

export default PickersReducer
