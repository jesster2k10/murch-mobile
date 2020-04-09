import {State} from 'reducers'
import UiSelectors from 'selectors/ui'

export default {
  authHeaders: (state: State) => state.auth.token,
  signIn: {
    loading: UiSelectors.loading('auth/signIn'),
    error: UiSelectors.error('auth/signIn'),
  },
  signedIn: (state: State) => state.auth.token && state.auth.user,
}
