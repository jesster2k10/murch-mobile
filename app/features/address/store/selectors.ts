import {State} from 'store/reducers'

export default {
  countrySelection: (state: State) => {
    const selection = state.pickers.country.addressForm || []
    return selection[0]
  },
}
