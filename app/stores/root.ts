import React from 'react'
import api from 'services/api'
import hydrate from 'services/hydrate'
import AuthStore from './auth'
import UiStore from './ui'

export class RootStore {
  public ui: UiStore
  public auth: AuthStore

  constructor() {
    this.ui = new UiStore()
    this.auth = new AuthStore(api, this.ui)

    hydrate('auth', this.auth)
  }
}

export const RootStoreContext = React.createContext(new RootStore())
