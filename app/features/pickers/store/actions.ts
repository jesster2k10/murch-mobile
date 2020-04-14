import {createAction} from '@reduxjs/toolkit'
import {PhotoIdentifier} from '@react-native-community/cameraroll'
import {CountryWithFlag} from '../static/countries'

type Photo = PhotoIdentifier['node']

export default {
  countryPicker: {
    selectCountry: createAction<{key: string; country: CountryWithFlag}>(
      'pickers/country/select',
    ),
    removeCountry: createAction<{key: string; country: CountryWithFlag}>(
      'pickers/country/remove',
    ),
    clearSelection: createAction<{key: string}>(
      'pickers/country/clearSelection',
    ),
    selectCountries: createAction<{key: string; countries: CountryWithFlag[]}>(
      'pickers/country/multipleSelection',
    ),
  },
  photoPicker: {
    selectPhoto: createAction<{key: string; photo: Photo}>(
      'pickers/photo/select',
    ),
    removePhoto: createAction<{key: string; photo: Photo}>(
      'pickers/photo/remove',
    ),
    clearSelection: createAction<{key: string}>('pickers/photo/clearSelection'),
    dismiss: createAction<{key: string}>('pickers/photo/dismiss'),
  },
  categories: {
    fetch: {
      request: createAction('fetchCategoriesRequest'),
      success: createAction<any[]>('fetchCategoriesSuccess'),
      failure: createAction<any>('fetchCategoriesFailure'),
    },
  },
}
