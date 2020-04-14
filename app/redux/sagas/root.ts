import {all} from 'redux-saga/effects'
import {sellSagas} from 'features/sell'
import {authSagas} from 'features/auth'
import {chatSagas} from 'features/chat'
import categoriesSagas from './categories'

export default function* rootSaga() {
  yield all([sellSagas(), categoriesSagas(), authSagas(), chatSagas()])
}
