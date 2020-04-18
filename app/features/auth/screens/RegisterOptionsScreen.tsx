import React from 'react'
import {AuthModalContent} from 'components'
import {useTheme} from 'styled-components'

const RegisterOptionsScreen = () => {
  const {screenWidth} = useTheme()

  return (
    <AuthModalContent
      height={screenWidth * 1.3}
      target="registerOptions"
      swipeable
    />
  )
}

export default RegisterOptionsScreen
