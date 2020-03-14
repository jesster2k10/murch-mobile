import {all} from 'redux-saga/effects'
import {sellSagas} from 'features/sell'

export default function* rootSaga() {
  yield all([sellSagas()])
}
