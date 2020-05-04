import {Alert} from 'react-native'
import {fork, takeLatest, call, put} from 'redux-saga/effects'
import {AnyAction} from 'redux'
import api from 'services/api'
import get from 'lodash/get'
import {navigate} from 'navigation/service'
import {Whisper} from 'components'
import {getDeepLink} from 'utils/links'
import ProgressHUD from '@jesster2k10/rn-progress-hud'
import {authService, SocialService} from 'services'
import actions from './actions'

function* signIn({payload}: AnyAction) {
  try {
    const {
      data: {
        session: {token, user},
      },
    } = yield call(api.post, '/sessions', {data: payload})
    yield put(actions.signIn.success({token, user}))
    yield call(authService.storeTokens, token.access_token, token.refresh_token)
    Whisper.whistle(`Welcome back ${user?.name || user?.username}`, {
      theme: 'success',
    })
    navigate('Root', {})
  } catch ({response}) {
    const error = get(
      response,
      'data.error.message',
      'Invalid login credentials',
    )
    Whisper.whistle(error, {theme: 'error'})
    yield put(actions.signIn.failure({error}))
  }
}

function* socialLogin(action: AnyAction) {
  const {
    payload: {provider},
  } = action

  try {
    // Create the new service from the provider
    const service = new SocialService(provider)

    // Present the social login
    const {status, error, accessToken} = yield call(service.presentLogin)

    // If success create the user identity
    if (status === 'success') {
      const {
        data: {
          data: {token, user},
        },
      } = yield call(api.post, `/identities/${provider}`, {
        data: {token: accessToken},
      })
      yield put(actions.socialSignIn.success({token, user, provider}))
      yield call(
        authService.storeTokens,
        token.access_token,
        token.refresh_token,
      )
      Whisper.whistle(`Welcome ${user?.name || user?.username}`, {
        theme: 'success',
      })
      navigate('Root', {})

      // If failure present the error
    } else if (status === 'error') {
      // Show error alert
      ProgressHUD.show(`Failed to sign in with ${provider}`, 'error')
      yield put(actions.socialSignIn.failure({error, provider}))

      // Just cancelled
    } else {
      yield put(actions.socialSignIn.cancelled({provider}))
    }
  } catch (error) {
    console.log(error)
    const message = error.message || `Failed to sign in with ${provider}`
    Alert.alert('Failed to Sign In', message)
    yield put(actions.socialSignIn.failure({error, provider}))
  }
}

function* resetPassword({payload}: AnyAction) {
  // TODO: CHANGE
  try {
    yield call(api.post, '/auth/password', {
      login: payload.login,
      redirect_url: getDeepLink('auth/password/edit'),
    })
    yield put(actions.resetPassword.success())
  } catch (error) {
    yield put(actions.resetPassword.failure({error}))
  } finally {
    Whisper.whistle('An email has been sent to your account if it exists', {
      theme: 'success',
      duration: 'medium',
    })
  }
}

function* signOut() {
  yield call(ProgressHUD.show)

  try {
    yield call(api.delete, '/sessions')
    yield put(actions.logout.success())
  } catch (error) {
    yield put(actions.logout.failure())
  } finally {
    yield call(authService.destroyTokens)
    yield call(ProgressHUD.dismiss, 0)
    Whisper.whistle('Signed Out', {theme: 'success'})
    navigate('Auth', {})
  }
}

function* watchResetPassword() {
  yield takeLatest(actions.resetPassword.request.type, resetPassword)
}

function* watchSignIn() {
  yield takeLatest(actions.signIn.request.type, signIn)
}

function* watchSignOut() {
  yield takeLatest(actions.logout.request.type, signOut)
}

function* watchSocialSignIn() {
  yield takeLatest(actions.socialSignIn.request.type, socialLogin)
}

export default function* authSagas() {
  yield fork(watchSignIn)
  yield fork(watchResetPassword)
  yield fork(watchSignOut)
  yield fork(watchSocialSignIn)
}
