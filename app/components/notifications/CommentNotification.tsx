import React from 'react'
import {View, Text} from 'react-native'
import {graphql, createFragmentContainer} from 'react-relay'
import {CommentNotification_notification} from 'generated/CommentNotification_notification.graphql'

interface CommentNotificationProps {
  notification: CommentNotification_notification
}

const CommentNotification = (_: CommentNotificationProps) => {
  return (
    <View>
      <Text>CommentNotification</Text>
    </View>
  )
}

export default createFragmentContainer(CommentNotification, {
  notification: graphql`
    fragment CommentNotification_notification on Notification {
      id
    }
  `,
})
