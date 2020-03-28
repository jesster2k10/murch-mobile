import React from 'react'
import {
  SystemMessageProps,
  SystemMessage,
  IMessage,
} from 'react-native-gifted-chat'
import {StyleSheet} from 'react-native'
import {fonts} from 'theme'
import omit from 'lodash/omit'

export const renderSystemMessage: React.FC<SystemMessageProps<IMessage>> = (
  props: SystemMessageProps<IMessage>,
) => (
  <SystemMessage
    {...props}
    textStyle={styles.text}
    containerStyle={styles.container}
  />
)

const styles = StyleSheet.create({
  container: {
    marginTop: 15,
    marginBottom: 25,
  },
  text: {
    ...omit(fonts.small, 'color'),
  },
})
