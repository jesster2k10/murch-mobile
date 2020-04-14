import {take, call, put, fork, select, takeLatest} from 'redux-saga/effects'
import { AnyAction } from 'redux'
import {PickerActions, PickerSelectors} from 'features/pickers'
import actions from './actions'

// function* uploadAttachments({payload}: AnyAction) {
//   yield 1
// }

// function* watchUploadAttachments() {
//   yield takeLatest(actions.uploadAttachments.request, uploadAttachments)
// }

function* watchPhotoPickerDismiss() {
  while (true) {
    const {payload} = yield take(PickerActions.photoPicker.dismiss)
    const key = payload?.key
    if (key === 'inbox') {
      const images = yield select(PickerSelectors.photoPicker.selection(key))
      yield put(actions.uploadAttachments.request(images))
    }
  }
}

export default function* chatSagas() {
  yield fork(watchPhotoPickerDismiss)
}
