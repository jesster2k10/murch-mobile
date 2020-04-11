import {State} from 'reducers'
import get from 'lodash/get'

const UiSelectors = {
  loading: (action: string) => (state: State) =>
    get(state.ui, `loading.${action}`),
  error: (action: String) => (state: State) => get(state.ui, `error.${action}`),
}

export default UiSelectors
