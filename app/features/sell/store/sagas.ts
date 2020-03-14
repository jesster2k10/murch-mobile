import {fork, take, put} from 'redux-saga/effects'
import {CategoriesActions} from 'features/category'
import actions from './actions'

function* watchSelectCategory() {
  while (true) {
    const {
      payload: {destination, category},
    } = yield take(CategoriesActions.select.type)
    if (destination === 'sell') {
      yield put(actions.selectCategory(category))
    }
  }
}

function* watchRemoveCategory() {
  while (true) {
    const {
      payload: {destination, category},
    } = yield take(CategoriesActions.remove.type)
    if (destination === 'sell') {
      yield put(actions.removeCategory(category))
    }
  }
}

export default function* sagas() {
  yield fork(watchSelectCategory)
  yield fork(watchRemoveCategory)
}
