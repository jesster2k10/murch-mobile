/* eslint-disable no-param-reassign */
import {createReducer} from '@reduxjs/toolkit'
import {PhotoIdentifier} from '@react-native-community/cameraroll'
import {CountryWithFlag} from '../static/countries'
import actions from './actions'

type PickersReducerState = {
  country: Record<string, CountryWithFlag[]>
  photo: Record<string, PhotoIdentifier['node'][]>
}

const initialState: PickersReducerState = {
  country: {},
  photo: {},
}

const {
  countryPicker: {
    selectCountry,
    removeCountry,
    clearSelection,
    selectCountries,
  },
  photoPicker: {
    selectPhoto,
    clearSelection: clearPhotoPickerSelection,
    removePhoto,
  },
} = actions

const PickersReducer = createReducer(initialState, {
  'persist/REHYDRATE': state => {
    state.country = {}
    state.photo = {}
  },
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
  [selectPhoto.type]: (state, {payload: {key, photo}}) => {
    const selection = state.photo[key] || []
    state.photo[key] = selection.concat(photo)
  },
  [removePhoto.type]: (state, {payload: {key, photo}}) => {
    const selection = state.photo[key]
    state.photo[key] = selection.filter(
      item =>
        item.image.uri !== photo.image.uri &&
        item.image.filename !== photo.image.filename,
    )
  },
  [clearPhotoPickerSelection.type]: (state, {payload: {key}}) => {
    state.photo[key] = []
  },
})

export default PickersReducer
