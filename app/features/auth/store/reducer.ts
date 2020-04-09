/* eslint-disable no-param-reassign */
import {createReducer} from '@reduxjs/toolkit'
import actions from './actions'

type AuthReducerState = {
  token?: AuthToken
  user?: ApiUser
}

const initialState: AuthReducerState = {}
const {signIn} = actions

const AuthReducer = createReducer(initialState, {
  [signIn.success.type]: (state, {payload: {user, token}}) => {
    state.user = user
    state.token = token
  },
})

export default AuthReducer
