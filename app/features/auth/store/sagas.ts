import {fork, takeLatest, call, put} from 'redux-saga/effects'
import {AnyAction} from 'redux'
import api from 'store/api'
import get from 'lodash/get'
import {storeAuthHeaders} from 'store/auth'
import {navigate} from 'navigation/service'
import pick from 'lodash/pick'
import {Whisper} from 'components'
import {getDeepLink} from 'utils/links'
import actions from './actions'
import registerSagas from './registerSagas'

function* signIn({payload}: AnyAction) {
  try {
    const {
      data: {data: {token, user}},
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
    Whisper.whistle(`Welcome back ${user?.name || user?.username}`, {theme: 'success'})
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
    Whisper.whistle('An email has been sent to your account if it exists', { theme: 'success', duration: 'medium' })
  }
}

function* watchResetPassword() {
  yield takeLatest(actions.resetPassword.request.type, resetPassword)
}

function* watchSignIn() {
  yield takeLatest(actions.signIn.request.type, signIn)
}

export default function* authSagas() {
  yield fork(watchSignIn)
  yield fork(watchResetPassword)
}
