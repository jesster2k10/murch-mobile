import {State} from 'store/reducers'

export default {
  countryPicker: {
    selection: (key: string) => (state: State) =>
      state.pickers.country[key] || [],
  },
}
