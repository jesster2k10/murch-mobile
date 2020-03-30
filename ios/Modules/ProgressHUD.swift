//
//  ProgressHUD.swift
//  Murch
//
//  Created by Jesse Onolememen on 24/02/2020.
//  Copyright © 2020 Facebook. All rights reserved.
//

import Foundation

@objc(ProgressHUD)
class ProgressHUD: NSObject {
  @objc func show(_ status: String?, style: String?) {
    DispatchQueue.main.async {
      switch style {
      case "info":
        SVProgressHUD.showInfo(withStatus: status)
      case "success":
        SVProgressHUD.showSuccess(withStatus: status)
      case "error":
        SVProgressHUD.showError(withStatus: status)
      default:
        SVProgressHUD.show(withStatus: status)
      }
    }
  }
  
  @objc func dismiss() {
    DispatchQueue.main.async {
      SVProgressHUD.dismiss()
    }
  }
  
  @objc func setFont(_ fontName: String, fontSize: CGFloat) {
    guard let font = UIFont(name: fontName, size: fontSize) else {return}
    DispatchQueue.main.async {
      SVProgressHUD.setFont(font)
    }
  }
  
  @objc func setBackgroundColor(_ color: UIColor) {
    DispatchQueue.main.async {
      SVProgressHUD.setBackgroundColor(color)
    }
  }
  
  @objc func setBackgroundLayerColor(_ color: UIColor) {
    DispatchQueue.main.async {
      SVProgressHUD.setBackgroundLayerColor(color)
    }
  }
  
  @objc func setForegroundColor(_ color: UIColor) {
    DispatchQueue.main.async {
      SVProgressHUD.setForegroundColor(color)
    }
  }
  
  @objc func setRingRadius(_ radius: CGFloat) {
    DispatchQueue.main.async {
      SVProgressHUD.setRingRadius(radius)
    }
  }
  
  @objc func setHapticsEnabled(_ hapticsEnabled: Bool) {
    DispatchQueue.main.async {
      SVProgressHUD.setHapticsEnabled(hapticsEnabled)
    }
  }
  
  @objc func setCornerRadius(_ cornerRadius: CGFloat) {
    DispatchQueue.main.async {
      SVProgressHUD.setCornerRadius(cornerRadius)
    }
  }
  
  @objc func setMaskType(_ maskTypeString: String) {
    DispatchQueue.main.async {
      var maskType = SVProgressHUDMaskType.none
      switch (maskTypeString) {
      case "black":
        maskType = SVProgressHUDMaskType.black
      case "gradient":
        maskType = SVProgressHUDMaskType.gradient
      case "clear":
        maskType = SVProgressHUDMaskType.clear
      case "custom":
          maskType = SVProgressHUDMaskType.custom
      default:
        break
      }
      
      SVProgressHUD.setDefaultMaskType(maskType)
    }
  }
  
  @objc func setFadeInDuration(_ duration: Double) {
    DispatchQueue.main.async {
      SVProgressHUD.setFadeInAnimationDuration(TimeInterval(duration))
    }
  }
  
  @objc func setFadeOutDuration(_ duration: Double) {
    DispatchQueue.main.async {
      SVProgressHUD.setFadeOutAnimationDuration(TimeInterval(duration))
    }
  }
  
  @objc func setMinimumDismissTimeInterval(_ interval: Double) {
    DispatchQueue.main.async {
      SVProgressHUD.setMinimumDismissTimeInterval(TimeInterval(interval))
    }
  }
  
  @objc func setMaximumDismissTimeInterval(_ interval: Double) {
    DispatchQueue.main.async {
      SVProgressHUD.setMaximumDismissTimeInterval(TimeInterval(interval))
    }
  }
  
  @objc
  static func requiresMainQueueSetup() -> Bool {
    return true
  }
}
