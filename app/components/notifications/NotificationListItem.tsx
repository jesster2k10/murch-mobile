import React from 'react'
import {graphql, createFragmentContainer} from 'react-relay'
import {NotificationListItem_notification} from 'generated/NotificationListItem_notification.graphql'
import {
  isLikeNotification,
  isFollowNotification,
  isChatMessageNotification,
} from 'utils/notifications'
import LikeNotification from './LikeNotification'
import FollowNotification from './FollowNotification'
import ChatMessageNotification from './ChatMessageNotification'

interface NotificationListItemProps {
  notification: NotificationListItem_notification
}

const NotificationListItem = ({notification}: NotificationListItemProps) => {
  let Component: any = null

  if (isLikeNotification(notification)) {
    Component = LikeNotification
  }

  if (isFollowNotification(notification)) {
    Component = FollowNotification
  }

  if (isChatMessageNotification(notification)) {
    Component = ChatMessageNotification
  }

  if (!Component) {
    return null
  }

  return <Component notification={notification} />
}

export default createFragmentContainer(NotificationListItem, {
  notification: graphql`
    fragment NotificationListItem_notification on Notification {
      id
      notificationType
      targetType
      secondaryTargetType
      ...ChatMessageNotification_notification
      ...LikeNotification_notification
      ...FollowNotification_notification
      ...CommentNotification_notification
    }
  `,
})
