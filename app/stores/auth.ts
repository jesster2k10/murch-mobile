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

  @computed get signedIn() {
    return !isEmpty(this.accessToken) && !isEmpty(this.refreshToken)
  }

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

      runInAction(() => {
        this.accessToken = access_token
        this.refreshToken = refresh_token
        this.currentUser = user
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
        runInAction(() => {
          this.socialSignInState[provider] = 'success'
          this.currentUser = user
          this.accessToken = token.access_token
          this.refreshToken = token.refresh_token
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
      runInAction(() => {
        this.accessToken = null
        this.refreshToken = null
        this.currentUser = null
      })

      this.uiStore.dismissProgress()
      this.uiStore.navigate('Auth')
    }
  }
}

export default AuthStore
