import {fork, takeLatest, call, put} from 'redux-saga/effects'
import {AnyAction} from 'redux'
import api from 'store/api'
import get from 'lodash/get'
import {storeAuthHeaders} from 'store/auth'
import {navigate} from 'navigation/service'
import pick from 'lodash/pick'
import {Whisper} from 'components'
import {getDeepLink} from 'utils/links'
import AsyncStorage from '@react-native-community/async-storage'
import {Alert} from 'react-native'
import ProgressHUD from '@jesster2k10/rn-progress-hud'
import actions from './actions'

function* signIn({payload}: AnyAction) {
  try {
    const {
      data: {
        data: {token, user},
      },
      headers,
    } = yield call(api.post, '/auth/sign_in', payload)
    const authHeaders = pick(headers, [
      'access-token',
      'token-type',
      'expiry',
      'client',
      'uid',
    ])
    yield put(actions.signIn.success({token, user}))
    yield call(storeAuthHeaders, authHeaders)
    Whisper.whistle(`Welcome back ${user?.name || user?.username}`, {
      theme: 'success',
    })
    navigate('Root', {})
  } catch ({response}) {
    const error = get(response, 'data.errors[0]', 'Invalid login credentials')
    Whisper.whistle(error, {theme: 'error'})
    yield put(actions.signIn.failure({error}))
  }
}

function* resetPassword({payload}: AnyAction) {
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
    yield call(api.delete, '/auth/sign_out')
    yield call(AsyncStorage.clear)
    yield put(actions.logout.success())
    yield call(ProgressHUD.dismiss)
    Whisper.whistle('Signed Out', {theme: 'success'})
    navigate('Auth', {})
  } catch (error) {
    yield put(actions.logout.failure())
    yield call(ProgressHUD.dismiss)
    Alert.alert(
      'Failed to Sign Out',
      `Please try again later. [Error: ${error}]`,
    )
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

export default function* authSagas() {
  yield fork(watchSignIn)
  yield fork(watchResetPassword)
  yield fork(watchSignOut)
}
