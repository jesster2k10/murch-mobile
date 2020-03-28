import {all} from 'redux-saga/effects'
import {sellSagas} from 'features/sell'
import {categoriesSagas} from 'features/category'

export default function* rootSaga() {
  yield all([sellSagas(), categoriesSagas()])
}
