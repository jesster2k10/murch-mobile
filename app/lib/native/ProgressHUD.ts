import {NativeModules, Platform, processColor} from 'react-native'

const {ProgressHUD: RNProgressHUD} = NativeModules

export type ProgressHUDDisplayStyle = 'info' | 'error' | 'success' | 'default'
export type ProgressHUDMaskType =
  | 'black'
  | 'clear'
  | 'gradient'
  | 'none'
  | 'custom'

export default class ProgressHUD {
  static show(
    status?: string | null,
    style: ProgressHUDDisplayStyle = 'default',
  ) {
    if (Platform.OS !== 'ios') return
    RNProgressHUD.show(status, style)
  }

  static dismiss() {
    if (Platform.OS !== 'ios') return
    ProgressHUD.dismiss()
  }

  static setFont(fontName: string, fontSize: number) {
    if (Platform.OS !== 'ios') return
    RNProgressHUD.setFont(fontName, fontSize)
  }

  static setBackgroundColor(color: string) {
    if (Platform.OS !== 'ios') return
    RNProgressHUD.setBackgroundColor(processColor(color))
  }

  static setBackgroundLayerColor(color: string) {
    if (Platform.OS !== 'ios') return
    RNProgressHUD.setBackgroundLayerColor(processColor(color))
  }

  static setRingRadius(ringRadius: number) {
    if (Platform.OS !== 'ios') return
    RNProgressHUD.setRingRadius(ringRadius)
  }

  static setCornerRadius(cornerRadius: number) {
    if (Platform.OS !== 'ios') return
    RNProgressHUD.setCornerRadius(cornerRadius)
  }

  static setHapticsEnabled(hapticsEnabled: Boolean) {
    if (Platform.OS !== 'ios') return
    RNProgressHUD.setHapticsEnabled(hapticsEnabled)
  }

  static setMaskType(maskType: ProgressHUDMaskType) {
    if (Platform.OS !== 'ios') return
    RNProgressHUD.setMaskType(maskType)
  }

  static setMinimumDismissTimeInterval(interval: number) {
    if (Platform.OS !== 'ios') return
    RNProgressHUD.setMinimumDismissTimeInterval(interval)
  }
}
