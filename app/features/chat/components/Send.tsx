import React from 'react'
import {StyleSheet, ActivityIndicator} from 'react-native'
import {Icon} from 'components'
import {Send as GiftedSend, SendProps} from 'react-native-gifted-chat'
import {rfs} from 'utils/rfs'
import {fonts} from 'theme'

const Send = ({
  uploading,
  onSend,
  ...props
}: SendProps & {uploading: boolean}) => (
  <GiftedSend
    {...props}
    textStyle={styles.sendText}
    containerStyle={styles.container}
    onSend={uploading ? undefined : onSend}>
    {uploading ? (
      <ActivityIndicator />
    ) : (
      <Icon type="feather" icon="send" style={styles.sendIcon} />
    )}
  </GiftedSend>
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

export default Send
