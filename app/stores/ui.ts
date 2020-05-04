import {navigate} from 'navigation/service'
import {Alert} from 'react-native'
import {action} from 'mobx'
import ProgressHUD from '@jesster2k10/rn-progress-hud'
import Whisper from '../components/whisper/Whisper'

class UiStore {
  /**
   * Shows a progress indicator
   *
   * @param message Progress Message
   * @param style Progress Style
   */
  @action showProgress(message?: string | null, style?: any) {
    ProgressHUD.show(message, style)
  }

  @action dismissProgress() {
    ProgressHUD.dismiss()
  }

  @action showErrorAlert(error: ApiError, options = {title: ''}) {
    Alert.alert(options.title ?? '', error.message)
  }

  @action showErrorWhistle(error: ApiError, defaultMessage?: string) {
    const message = error.message ?? defaultMessage
    Whisper.whistle(message, {theme: 'error'})
  }

  @action showSuccessWhistle(message: string) {
    Whisper.whistle(message, {theme: 'success'})
  }

  @action navigate(path: string, params: Record<string, any> = {}) {
    navigate(path, params)
  }
}

export default UiStore
