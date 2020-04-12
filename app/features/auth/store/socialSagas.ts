import {fork, takeLatest, call, put} from 'redux-saga/effects'
import {GoogleSignin} from '@react-native-community/google-signin'
import actions from './actions'

const {socialSignIn} = actions

function* googleSignIn() {
  try {
    yield call(GoogleSignin.hasPlayServices)
    const userInfo = yield call(GoogleSignin.signIn)
    yield put(socialSignIn.google.success({userInfo}))
  } catch (error) {
    yield put(socialSignIn.google.failure({error}))
  }
}

function* watchGoogleSignIn() {
  yield takeLatest(socialSignIn.google.request.type, googleSignIn)
}

export default function* socialSagas() {
  yield fork(watchGoogleSignIn)
}
