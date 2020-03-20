import {createReducer} from '@reduxjs/toolkit'

type AuthReducerState = {
  user: {id: number}
}

const initialState: AuthReducerState = {
  user: {},
  headers: {},
}
const AuthReducer = createReducer(initialState, {})
