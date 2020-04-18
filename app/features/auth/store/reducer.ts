/* eslint-disable no-param-reassign */
import {createReducer} from '@reduxjs/toolkit'
import moment from 'moment'
import actions from './actions'

type AuthReducerState = {
  token?: AuthToken
  user?: ApiUser
  signUpForm: {
    username: string
    birthday: Date
    email: string
    password: string
  }
  identityExists: boolean
  suggestedUsername?: string | null
}

const initialState: AuthReducerState = {
  signUpForm: {
    username: '',
    email: '',
    password: '',
    birthday: moment().subtract(16, 'years').toDate(),
  },
  identityExists: false,
  suggestedUsername: null,
}

const {signIn, signUp, identities, setCurrentUser, logout} = actions

const AuthReducer = createReducer(initialState, {
  [signIn.success.type]: (state, {payload: {user, token}}) => {
    state.user = user
    state.token = token
  },
  [signUp.setFormValues.type]: (state, {payload}) => {
    state.signUpForm = {
      ...(state.signUpForm || {}),
      ...payload,
    }
  },
  [identities.success.type]: (state, {payload: exists}) => {
    state.identityExists = exists
  },
  [identities.failure.type]: (state, _) => {
    state.identityExists = false
  },
  [identities.setSuggestedUsername.type]: (state, {payload}) => {
    state.suggestedUsername = payload
  },
  [setCurrentUser.type]: (state, {payload: {user}}) => {
    state.user = user
  },
  [logout.success.type]: (state) => {
    state.token = undefined
    state.user = undefined
  },
})

export default AuthReducer
