import {State} from 'reducers'

export default {
  countryPicker: {
    selection: (key: string) => (state: State) =>
      state.pickers.country[key] || [],
  },
  photoPicker: {
    selection: (key: string) => (state: State) => state.pickers.photo[key],
  },
}
