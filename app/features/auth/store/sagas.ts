import {fork, takeLatest, call, put} from 'redux-saga/effects'
import {AnyAction} from 'redux'
import api from 'store/api'
import actions from './actions'

function* signIn({payload}: AnyAction) {
  try {
    const {
      data: {token, user},
    } = yield call(api.post, '/auth/sign_in', {
      data: {
        email: payload.email,
        password: payload.password,
      },
    })
    yield put(actions.signIn.success({token, user}))
  } catch (error) {
    console.log(error)
    const {
      response: {data},
    } = error
    yield put(actions.signIn.failure({error}))
  }
}

function* watchSignIn() {
  yield takeLatest(actions.signIn.request.type, signIn)
}

export default function* authSagas() {
  yield fork(watchSignIn)
}
