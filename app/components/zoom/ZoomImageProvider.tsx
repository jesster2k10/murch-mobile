import React from 'react'
import {ZoomImage} from './ZoomImage'

interface ZoomImageProviderProps {
  children: React.ReactNode
}

export const ZoomImageProvider = ({children}: ZoomImageProviderProps) => (
  <>
    <ZoomImage
      ref={(instance) => {
        ZoomImage.instance = instance
      }}
    />
    {React.Children.only(children)}
  </>
)
