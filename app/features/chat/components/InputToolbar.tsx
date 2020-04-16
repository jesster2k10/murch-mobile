import React from 'react'
import {StyleSheet} from 'react-native'
import {InputToolbar} from 'react-native-gifted-chat'
import {themeStyles} from 'theme'

export const renderInputToolbar = (props: InputToolbarProps) => (
  <>
    <InputToolbar
      {...props}
      containerStyle={styles.inputContainer}
      primaryStyle={styles.inputPrimary}
    />
  </>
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
