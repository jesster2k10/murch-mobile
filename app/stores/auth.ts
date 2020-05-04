import {observable, action, runInAction, computed} from 'mobx'
import {persist} from 'mobx-persist'
import {authService, SocialService} from 'services'
import {AxiosInstance} from 'axios'
import isEmpty from 'lodash/isEmpty'
import UiStore from './ui'

export type SignUpForm = {
  username: string
  birthday: string
  email: string
}

type Keys = 'signIn' | 'signUp' | 'socialSignIn' | 'fetchCurrentUser'
type State = 'idle' | 'pending' | 'success' | 'error' | 'cancelled'

class AuthStore {
  @observable identityExists = false
  @observable suggestedUsername: string
  @observable state: Record<Keys, State> = {
    signIn: 'idle',
    signUp: 'idle',
    socialSignIn: 'idle',
    fetchCurrentUser: 'idle',
  }

  @observable signUpErrorMessages: string[] = []

  @observable socialSignInState: Record<SocialProvider, State> = {
    facebook: 'idle',
    google: 'idle',
  }

  @observable socialSignInError: Record<SocialProvider, ApiError | null> = {
    facebook: null,
    google: null,
  }
  @observable socialSignInService: SocialService

  @persist @observable accessToken: string | null
  @persist @observable refreshToken: string | null

  @persist('object') @observable currentUser: ApiUser | null
  @persist('object') @observable signUpForm: SignUpForm

  constructor(
    protected readonly store: AxiosInstance,
    protected readonly uiStore: UiStore,
  ) {}

  /**
   * Returns wether the user is signed in
   */

  @computed get signedIn() {
    return !isEmpty(this.accessToken) && !isEmpty(this.refreshToken)
  }

  /**
   * Fetches the current authenticated user
   */
  @action
  async fetchCurrentUser() {
    this.state.fetchCurrentUser = 'pending'
    try {
      const {user} = await this.store.get('/me')
      runInAction(() => {
        this.state.fetchCurrentUser = 'success'
        this.currentUser = user
      })
    } catch (error) {
      runInAction(() => {
        this.state.fetchCurrentUser = 'error'
      })
      // TODO
    }
  }

  @action setSignUpFormValues(values: SignUpForm) {
    this.signUpForm = values
  }

  /**
   * Signs up a user
   *
   * @param values Form values
   */

  @action
  async signUp(values: SignUpForm) {
    this.state.signUp = 'pending'
    this.uiStore.showProgress()

    try {
      const {
        data: {
          user,
          token: {access_token, refresh_token},
        },
      } = await this.store.post('/users', {data: values})
      await authService.storeTokens(access_token, refresh_token)
      this.setUser(user)
      this.setTokens(access_token, refresh_token)
      this.uiStore.showProgress(null, 'success')
      this.uiStore.navigate('Root')
    } catch (error) {
      this.uiStore.dismissProgress()
      this.uiStore.showErrorAlert(error, {title: 'Failed to sign up'})
      runInAction(() => {
        this.state.signUp = 'error'
        this.signUpErrorMessages = error?.validation?.messages || []
      })
    }
  }

  /**
   * Signs in a user and stores the auth token
   *
   * @param login User's login
   * @param password User's password
   */
  @action
  async signIn(login: string, password: string) {
    this.state.signIn = 'pending'
    this.accessToken = null
    this.refreshToken = null
    this.currentUser = null

    try {
      const {
        session: {
          token: {access_token, refresh_token},
          user,
        },
      } = await this.store.post('/sessions', {data: {login, password}})
      await authService.storeTokens(access_token, refresh_token)
      const userName = user?.name || user?.username
      this.uiStore.showSuccessWhistle(`Welcome back ${userName}`)
      this.uiStore.navigate('Root')
      this.setUser(user)
      this.setTokens(access_token, refresh_token)

      runInAction(() => {
        this.state.signIn = 'success'
      })
    } catch (error) {
      this.uiStore.showErrorWhistle(error)
      runInAction(() => {
        this.state.signIn = 'error'
      })
    }
  }

  /**
   * Handles external (social) logins.
   * Presents the login UI and handles user account creation
   *
   * @param provider The external login provider
   */
  @action async socialLogin(provider: SocialProvider) {
    this.socialSignInState[provider] = 'pending'
    this.socialSignInError[provider] = null
    this.socialSignInService = new SocialService(provider)
    const errorTitle = `Failed to sign in with ${provider}`

    try {
      const {status, token, user} = await this.socialSignInService.signIn()

      if (status === 'cancelled') {
        runInAction(() => {
          this.socialSignInState[provider] = 'cancelled'
        })
      } else if (token && user) {
        this.setUser(user)
        this.setTokens(token.access_token, token.refresh_token)

        runInAction(() => {
          this.socialSignInState[provider] = 'success'
        })

        this.uiStore.showSuccessWhistle(`Welcome ${user.name || user.username}`)
        this.uiStore.navigate('Root')
      } else {
        const error = {
          message: 'An unknown error ocurred. Please try again later.',
          code: 'UnknownError',
          status: 500,
        }
        this.uiStore.showErrorAlert(error, {title: errorTitle})

        runInAction(() => {
          this.socialSignInState[provider] = 'error'
          this.socialSignInError[provider] = error
        })
      }
    } catch (error) {
      this.uiStore.showErrorAlert(error, {title: errorTitle})

      runInAction(() => {
        this.socialSignInState[provider] = 'error'
        this.socialSignInError[provider] = error
      })
    }
  }

  /**
   * Logs out a user and deletes the auth token.
   * We want to "logout" the user even if the network request fails
   */
  @action async logout() {
    this.uiStore.showProgress()

    try {
      await this.store.delete('/sessions')
      await authService.destroyTokens()
    } catch (error) {
      console.log(`[Logout Error]: ${error}`)
      // TODO: send error to firebase analytics
    } finally {
      this.setUser(null)
      this.setTokens(null, null)
      this.uiStore.dismissProgress()
      this.uiStore.navigate('Auth')
    }
  }

  @action.bound setUser(user: ApiUser | null) {
    this.currentUser = user
  }

  @action.bound setTokens(
    accessToken: string | null,
    refreshToken: string | null,
  ) {
    this.accessToken = accessToken
    this.refreshToken = refreshToken
  }
}

export default AuthStore
