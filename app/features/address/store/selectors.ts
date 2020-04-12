import {State} from 'reducers'

export default {
  countrySelection: (state: State) => {
    const selection = state.pickers.country.addressForm || []
    return selection[0]
  },
  picker: {
    selected: (destination: string) => (state: State) => {
      return state.address.selected[destination]
    },
  },
}
