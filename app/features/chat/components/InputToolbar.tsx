import React from 'react'
import {StyleSheet} from 'react-native'
import {InputToolbar, InputToolbarProps} from 'react-native-gifted-chat'
import {themeStyles} from 'theme'
import {useTheme} from 'styled-components'

const ColoredInputToolbar = (props: InputToolbarProps) => {
  const {background: backgroundColor} = useTheme()
  return (
    <InputToolbar
      {...props}
      containerStyle={[styles.inputContainer, {backgroundColor}]}
      primaryStyle={styles.inputPrimary}
    />
  )
}

export const renderInputToolbar = (props: InputToolbarProps) => (
  <ColoredInputToolbar {...props} />
)

const styles = StyleSheet.create({
  inputContainer: {
    ...themeStyles.borderTop,
    paddingHorizontal: 10,
    marginTop: 10,
    justifyContent: 'flex-end',
    alignItems: 'center',
  },
  inputPrimary: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
})
