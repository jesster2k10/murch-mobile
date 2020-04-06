import {fork, take, put} from 'redux-saga/effects'
import {CategoryActions} from 'actions'
import actions from './actions'

function* watchSelectCategory() {
  while (true) {
    const {
      payload: {destination, category},
    } = yield take(CategoryActions.select.type)
    if (destination === 'sell') {
      yield put(actions.selectCategory(category))
    }
  }
}

function* watchRemoveCategory() {
  while (true) {
    const {
      payload: {destination, category},
    } = yield take(CategoryActions.remove.type)
    if (destination === 'sell') {
      yield put(actions.removeCategory(category))
    }
  }
}

export default function* sagas() {
  yield fork(watchSelectCategory)
  yield fork(watchRemoveCategory)
}
