import {State} from 'reducers'
import UiSelectors from 'selectors/ui'
import isEmpty from 'lodash/isEmpty'

export default {
  authHeaders: (state: State) => state.auth.token,
  signIn: {
    loading: UiSelectors.loading('auth/signIn'),
    error: UiSelectors.error('auth/signIn'),
  },
  resetPassword: {
    loading: UiSelectors.loading('auth/resetPassword'),
  },
  signedIn: (state: State) => {
    return !isEmpty(state.auth.token) && !isEmpty(state.auth.user)
  },
  signUp: {
    form: (state: State) => state.auth.signUpForm || {},
  },
  socialSignIn: {
    loading: (provider: SocialProvider) => (state: State) =>
      state.auth.socialSignInLoading[provider],
    error: (provider: SocialProvider) => (state: State) =>
      state.auth.socialSignInError[provider],
  },
  identityExists: (state: State) => state.auth.identityExists,
  suggestedUsername: (state: State) => state.auth.suggestedUsername,
  fetchIdentityLoading: UiSelectors.loading('auth/identities'),
  onboarded: (state: State) => state.auth.user?.onboarded ?? true,
}
