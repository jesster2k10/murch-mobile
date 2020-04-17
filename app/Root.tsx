import React from 'react'
import {AppearanceProvider} from 'react-native-appearance'
import {App} from './App'

const Root = () => (
  <AppearanceProvider>
    <App />
  </AppearanceProvider>
)

export default Root
