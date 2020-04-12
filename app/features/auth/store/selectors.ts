import {State} from 'reducers'
import UiSelectors from 'selectors/ui'

export default {
  authHeaders: (state: State) => state.auth.token,
  signIn: {
    loading: UiSelectors.loading('auth/signIn'),
    error: UiSelectors.error('auth/signIn'),
  },
  resetPassword: {
    loading: UiSelectors.loading('auth/resetPassword'),
  },
  signedIn: (state: State) => state.auth.token && state.auth.user,
  signUp: {
    form: (state: State) => state.auth.signUpForm || {},
  },
}
