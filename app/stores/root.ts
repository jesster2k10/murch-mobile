import React from 'react'
import api from 'services/api'
import hydrate from 'services/hydrate'
import AuthStore from './auth'
import UiStore from './ui'
import RegistrationStore from './registration'

export class RootStore {
  public ui: UiStore
  public auth: AuthStore
  public registration: RegistrationStore

  constructor() {
    this.ui = new UiStore()
    this.auth = new AuthStore(api, this.ui)
    this.registration = new RegistrationStore(api, this.auth, this.ui)

    hydrate('auth', this.auth)
    hydrate('registration', this.registration)
  }
}

export const RootStoreContext = React.createContext(new RootStore())
