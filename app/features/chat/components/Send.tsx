import React from 'react'
import {StyleSheet} from 'react-native'
import {Icon} from 'components'
import {Send, SendProps} from 'react-native-gifted-chat'
import {rfs} from 'utils/rfs'
import {fonts} from 'theme'

export const renderSend = (props: SendProps) => (
  <Send
    {...props}
    textStyle={styles.sendText}
    containerStyle={styles.container}>
    <Icon type="feather" icon="send" style={styles.sendIcon} />
  </Send>
)

const styles = StyleSheet.create({
  sendText: {
    ...fonts.bold,
    paddingTop: 10,
  },
  container: {
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  sendIcon: {
    fontSize: rfs(18),
    marginTop: 10,
  },
})
