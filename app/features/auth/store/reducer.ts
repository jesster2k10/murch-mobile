/* eslint-disable no-param-reassign */
import {createReducer} from '@reduxjs/toolkit'
import actions from './actions'

type AuthReducerState = {
  token?: AuthToken
  user?: ApiUser
  signUpForm: {
    username: string
    birthday?: Date
    email: string
    password: string
  }
}

const initialState: AuthReducerState = {
  signUpForm: {
    username: '',
    email: '',
    password: '',
  },
}

const {signIn, signUp} = actions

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
})

export default AuthReducer
