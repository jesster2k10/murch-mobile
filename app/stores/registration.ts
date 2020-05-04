import {AxiosInstance} from 'axios'
import {action, observable, runInAction} from 'mobx'
import {persist} from 'mobx-persist'
import moment from 'moment'
import mergeWith from 'lodash/mergeWith'
import {authService} from 'services'
import AuthStore from './auth'
import UiStore from './ui'

export type SignUpForm = {
  username: string
  birthday: Date
  email: string
}

type Keys = 'signUp' | 'checkForEmail' | 'checkForUsername' | 'fetchSuggestion'
type State = Record<Keys, ObservableState>

class RegistrationStore {
  @persist('object') @observable values: SignUpForm = {
    email: '',
    birthday: moment().subtract(18, 'years').toDate(),
    username: '',
  }

  @observable state: State = {
    signUp: 'idle',
    checkForEmail: 'idle',
    checkForUsername: 'idle',
    fetchSuggestion: 'idle',
  }
  @observable errorMessages: string[] = []

  @observable emailExists: boolean
  @observable usernameExists: boolean
  @observable suggestedUsername: string | null

  constructor(
    protected readonly store: AxiosInstance,
    protected readonly authStore: AuthStore,
    protected readonly uiStore: UiStore,
  ) {
    this.signUp = this.signUp.bind(this)
  }

  @action resetEmailExists() {
    this.emailExists = false
  }

  @action resetUsernameExists() {
    this.usernameExists = false
  }

  /**
   * Updates the form values
   *
   * @param values
   */

  @action setValues(values: SignUpForm) {
    this.values = mergeWith({}, this.values, values)
    console.log(JSON.stringify(this.values))
  }

  /**
   * Checks wether a given email has been taken already
   *
   * @param email The email to check for
   */
  @action async checkIfEmailExists(email: string) {
    this.state.checkForEmail = 'pending'
    try {
      const {
        login: {exists},
      } = await this.store.get('/logins', {
        params: {email, type: 'email'},
      })

      this.fetchSuggestedUsername(email)

      runInAction(() => {
        this.emailExists = exists
        this.state.checkForEmail = 'success'
      })
    } catch (error) {
      // TODO: send to firebase anayltics
      console.log(`[RegistrationStore.checkIfEmailExists] Error: ${error}`)

      // Just assume it to be false so the user can carry on
      // with the registration flow
      runInAction(() => {
        this.emailExists = false
        this.state.checkForEmail = 'success'
      })
    }
  }
  /**
   * Checks wether a given username has been taken already
   *
   * @param username The username to check for
   */
  @action async checkIfUsernameExists(username: string) {
    this.state.checkForUsername = 'pending'
    try {
      const {
        login: {exists},
      } = await this.store.get('/logins', {
        params: {username, type: 'username'},
      })

      runInAction(() => {
        this.usernameExists = exists
        this.state.checkForUsername = 'success'
      })
    } catch (error) {
      // TODO: send to firebase anayltics
      console.log(`[RegistrationStore.checkIfUsernameExists] Error: ${error}`)

      // Just assume it to be false so the user can carry on
      // with the registration flow
      runInAction(() => {
        this.usernameExists = false
        this.state.checkForUsername = 'success'
      })
    }
  }

  /**
   * Returns a suggested username given a token e.g. email
   *
   * @param token The token to be used
   */
  @action async fetchSuggestedUsername(token: string) {
    this.state.fetchSuggestion = 'pending'
    try {
      const {
        login: {suggestion},
      } = await this.store.get('/logins', {
        params: {email: token, type: 'suggested'},
      })
      runInAction(() => {
        this.state.fetchSuggestion = 'success'
        this.suggestedUsername = suggestion
      })
    } catch (error) {
      runInAction(() => {
        this.state.fetchSuggestion = 'success'
        this.suggestedUsername = null
      })
    }
  }

  /**
   * Signs up a user
   *
   * @param values Form values
   */

  @action async signUp() {
    this.state.signUp = 'pending'
    this.errorMessages = []
    this.uiStore.showProgress()

    console.log(JSON.stringify(this.values))

    try {
      const {
        data: {
          user,
          token: {access_token, refresh_token},
        },
      } = await this.store.post('/users', {data: this.values})
      await authService.storeTokens(access_token, refresh_token)

      runInAction(() => {
        this.state.signUp = 'success'
      })

      this.authStore.setUser(user)
      this.authStore.setTokens(access_token, refresh_token)
      this.uiStore.showProgress(null, 'success')
      this.uiStore.navigate('Root')
    } catch (error) {
      this.uiStore.dismissProgress()
      this.uiStore.showErrorAlert(error, {title: 'Failed to sign up'})
      runInAction(() => {
        this.state.signUp = 'error'
        this.errorMessages = error?.validation?.messages || []
      })
    }
  }
}

export default RegistrationStore
