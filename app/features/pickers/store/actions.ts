import {createAction} from '@reduxjs/toolkit'
import {CountryWithFlag} from '../static/countries'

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
}
