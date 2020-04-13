import React from 'react'
import {View, Text} from 'react-native'
import {graphql, createFragmentContainer} from 'react-relay'
import {FollowNotification_notification} from 'generated/FollowNotification_notification.graphql'

interface FollowNotificationProps {
  notification: FollowNotification_notification
}

const FollowNotification = (_: FollowNotificationProps) => {
  return (
    <View>
      <Text>FollowNotification</Text>
    </View>
  )
}

export default createFragmentContainer(FollowNotification, {
  notification: graphql`
    fragment FollowNotification_notification on Notification {
      id
    }
  `,
})
