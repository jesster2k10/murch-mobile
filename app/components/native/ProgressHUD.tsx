import React, {useEffect} from 'react'
import {fonts} from 'theme'
import styled from 'styled-components/native'
import ProgressHUD, {
  ProgressHUDDisplayStyle,
} from '../../lib/native/ProgressHUD'

interface ProgressHUDProps {
  visible: boolean
  message?: string
  style?: ProgressHUDDisplayStyle
  fontSize?: number
  fontFamily?: string
}

const ProgressHUDComponent = ({
  visible,
  message,
  style,
  fontSize = fonts.small.fontSize,
  fontFamily = fonts.small.fontFamily,
}: ProgressHUDProps) => {
  useEffect(() => {
    if (visible) {
      ProgressHUD.show(message, style)
    } else {
      ProgressHUD.dismiss()
    }
  }, [visible])

  useEffect(() => {
    ProgressHUD.setFont(fontFamily, fontSize)
  }, [fontSize, fontFamily])

  return <Overlay />
}

const Overlay = styled.View`
  position: absolute;
  left: 0;
  right: 0;
  top: 0;
  bottom: 0;
  background-color: transparent;
  z-index: 1000;
`

export default ProgressHUDComponent
