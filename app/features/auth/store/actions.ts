import {createAction} from '@reduxjs/toolkit'

export type SignInRequestPayload = {
  login: string
  password: string
}

type SignInSuccessPayload = {
  token: AuthToken
  user: ApiUser
  provider?: string
}

type SocialRequestPayload = {
  provider: SocialProvider
  linkAccount?: boolean
}

type SocialCancelledPayload = {
  provider: string
}

type FailurePayload = {
  error?: any
  provider?: string
}

export default {
  signIn: {
    request: createAction<SignInRequestPayload>('auth/signInRequest'),
    success: createAction<SignInSuccessPayload>('auth/signInSuccess'),
    failure: createAction<FailurePayload>('auth/signInFailure'),
  },
  logout: {
    request: createAction('auth/logoutRequest'),
    success: createAction('auth/logoutSuccess'),
    failure: createAction('auth/logoutFailure'),
  },
  signUp: {
    setFormValues: createAction<any>('auth/signUpSetFormValues'),
  },
  resetPassword: {
    request: createAction<{login: string}>('auth/resetPasswordRequest'),
    success: createAction('auth/resetPasswordSuccess'),
    failure: createAction<FailurePayload>('auth/resetPasswordFailure'),
  },
  socialSignIn: {
    request: createAction<SocialRequestPayload>('auth/socialSignInRequest'),
    success: createAction<SignInSuccessPayload>('auth/socialSignInSuccess'),
    cancelled: createAction<SocialCancelledPayload>(
      'auth/socialSignInCancelled',
    ),
    failure: createAction<FailurePayload>('auth/socialSignInFailure'),
  },
  identities: {
    request: createAction<string>('auth/identitiesRequest'),
    success: createAction<{exists: boolean}>('auth/identitiesSuccess'),
    failure: createAction<FailurePayload>('auth/identitiesFailure'),
    setSuggestedUsername: createAction<string>(
      'auth/identities/setSuggestedUsername',
    ),
  },
  setCurrentUser: createAction<{user: ApiUser}>('auth/setCurrentUser'),
}
