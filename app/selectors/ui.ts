import {State} from 'reducers'

const UiSelectors = {
  loading: (action: string) => (state: State) => state.ui.loading[action],
}

export default UiSelectors
