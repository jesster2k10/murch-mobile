import React from 'react'
import {View, Text} from 'react-native'
import {graphql, createFragmentContainer} from 'react-relay'
import {LikeNotification_notification} from 'generated/LikeNotification_notification.graphql'

interface LikeNotificationProps {
  notification: LikeNotification_notification
}

const LikeNotification = (_: LikeNotificationProps) => {
  return (
    <View>
      <Text>LikeNotification</Text>
    </View>
  )
}

export default createFragmentContainer(LikeNotification, {
  notification: graphql`
    fragment LikeNotification_notification on Notification {
      id
      actor {
        username
      }

      secondaryTarget {
        ... on Listing {
          id
          title
          thumbs: media(variant: thumb) {
            url
          }
        }
      }
    }
  `,
})
