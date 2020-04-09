import {createAction} from '@reduxjs/toolkit'

export type SignInRequestPayload = {
  email: string
  password: string
}

type SignInSuccessPayload = {
  token: AuthToken
  user: ApiUser
}

type SignInFailurePayload = {
  error?: any
}

export default {
  signIn: {
    request: createAction<SignInRequestPayload>('auth/signInRequest'),
    success: createAction<SignInSuccessPayload>('auth/signInSuccess'),
    failure: createAction<SignInFailurePayload>('auth/signInFailure'),
  },
}
