import api from 'services/api'
import {AnyAction} from 'redux'
import {takeLatest, fork, call, put} from 'redux-saga/effects'
import actions from '../actions/categories'

function* fetchCategories({payload: {level = 1}}: AnyAction) {
  try {
    const {
      data: {categories},
    } = yield call(api.get, '/categories', {params: {level}})
    yield put(actions.fetch.success(categories))
  } catch (error) {
    yield put(actions.fetch.failure(error))
  }
}

function* watchFetchCategories() {
  yield takeLatest(actions.fetch.request, fetchCategories)
}

export default function* categorySagas() {
  yield fork(watchFetchCategories)
}
