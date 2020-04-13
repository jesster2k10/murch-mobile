import React from 'react'
import {graphql, createFragmentContainer} from 'react-relay'
import {ChatMessageNotification_notification} from 'generated/ChatMessageNotification_notification.graphql'
import NotificationRow from './NotificationRow'

interface ChatMessageNotificationProps {
  notification: ChatMessageNotification_notification
}

const ChatMessageNotification = ({
  notification,
}: ChatMessageNotificationProps) => {
  const title = `${notification.actor?.username} sent you message`
  return <NotificationRow title={title} notification={notification} />
}

export default createFragmentContainer(ChatMessageNotification, {
  notification: graphql`
    fragment ChatMessageNotification_notification on Notification {
      secondaryTarget {
        ... on ChatMessage {
          id
          content
        }
      }

      actor {
        username
      }

      ...NotificationRow_notification
    }
  `,
})
